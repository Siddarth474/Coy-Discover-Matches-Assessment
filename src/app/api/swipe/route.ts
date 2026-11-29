import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "../../../lib/prisma";
import { DEMO_USER_ID, SwipeAction } from "../../../utils/constant";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };
const swipeRequestSchema = z.object({
  targetId: z.string().trim().min(1),
  action: z.enum([SwipeAction.LIKE, SwipeAction.PASS]),
});

class SwipeRequestError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

function parseInterests(value: string): string[] {
  try {
    const interests: unknown = JSON.parse(value);
    return Array.isArray(interests) &&
      interests.every((item) => typeof item === "string")
      ? interests
      : [];
  } catch {
    return [];
  }
}

function isUniqueConstraintError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "P2002"
  );
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const input = swipeRequestSchema.safeParse(body);

  if (!input.success) {
    return NextResponse.json(
      { error: "A valid targetId and action are required." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  const { targetId, action } = input.data;

  if (targetId === DEMO_USER_ID) {
    return NextResponse.json(
      { error: "You cannot swipe on yourself." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  try {
    const result = await prisma.$transaction(async (tx) => {
      const [currentUser, target] = await Promise.all([
        tx.user.findUnique({
          where: { id: DEMO_USER_ID },
          select: {
            id: true,
            name: true,
            age: true,
            photoUrl: true,
            bio: true,
            city: true,
            interests: true,
          },
        }),
        tx.user.findUnique({
          where: { id: targetId },
          select: {
            id: true,
            name: true,
            age: true,
            photoUrl: true,
            bio: true,
            city: true,
            interests: true,
          },
        }),
      ]);

      if (!currentUser) {
        throw new SwipeRequestError(404, "Demo user was not found.");
      }

      if (!target) {
        throw new SwipeRequestError(404, "Profile not found.");
      }

      const existingSwipe = await tx.swipe.findUnique({
        where: {
          swiperId_targetId: { swiperId: DEMO_USER_ID, targetId },
        },
        select: { id: true },
      });

      if (existingSwipe) {
        throw new SwipeRequestError(
          409,
          "You have already swiped on this profile.",
        );
      }

      await tx.swipe.create({
        data: { swiperId: DEMO_USER_ID, targetId, action },
      });

      if (action === SwipeAction.PASS) {
        return { matched: false } as const;
      }

      const reciprocalSwipe = await tx.swipe.findUnique({
        where: {
          swiperId_targetId: { swiperId: targetId, targetId: DEMO_USER_ID },
        },
        select: { action: true },
      });

      if (reciprocalSwipe?.action !== SwipeAction.LIKE) {
        return { matched: false } as const;
      }

      const [user1Id, user2Id] = [DEMO_USER_ID, targetId].sort();
      const match = await tx.match.upsert({
        where: { user1Id_user2Id: { user1Id, user2Id } },
        update: {},
        create: { user1Id, user2Id },
        select: { id: true },
      });

      return {
        matched: true,
        match: {
          id: match.id,
          profile: {
            ...target,
            interests: parseInterests(target.interests),
          },
          currentUser: {
            ...currentUser,
            interests: parseInterests(currentUser.interests),
          },
        },
      } as const;
    });

    return NextResponse.json(result, {
      status: 201,
      headers: NO_STORE_HEADERS,
    });

  } catch (error) {
    if (error instanceof SwipeRequestError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status, headers: NO_STORE_HEADERS },
      );
    }

    if (isUniqueConstraintError(error)) {
      return NextResponse.json(
        { error: "You have already swiped on this profile." },
        { status: 409, headers: NO_STORE_HEADERS },
      );
    }

    console.error("Unable to save swipe:", error);
    return NextResponse.json(
      { error: "Unable to save swipe." },
      { status: 500, headers: NO_STORE_HEADERS },
    );
  }
}
