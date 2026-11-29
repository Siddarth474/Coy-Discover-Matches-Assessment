import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { DEMO_USER_ID } from "../../../utils/constant";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

const PROFILE_SELECT = {
  id: true,
  name: true,
  age: true,
  photoUrl: true,
  bio: true,
  city: true,
  interests: true,
} as const;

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

export async function GET() {
  try {
    const currentUser = await prisma.user.findUnique({
      where: { id: DEMO_USER_ID },
      select: {
        id: true,
      },
    });

    if (!currentUser) {
      console.error("Demo user not found. Run the seed scripts");
      return NextResponse.json(
        { error: "Unable to load your matches." },
        { status: 500, headers: NO_STORE_HEADERS },
      );
    }

    const matchRecords = await prisma.match.findMany({
      where: {
        OR: [{ user1Id: DEMO_USER_ID }, { user2Id: DEMO_USER_ID }],
      },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      select: {
        id: true,
        createdAt: true,
        user1: { select: PROFILE_SELECT },
        user2: { select: PROFILE_SELECT },
      },
    });

    const matches = matchRecords.map((record) => {
      const otherUser =
        record.user1.id === DEMO_USER_ID ? record.user2 : record.user1;

      return {
        id: record.id,
        matchedAt: record.createdAt.toISOString(),
        profile: {
          ...otherUser,
          interests: parseInterests(otherUser.interests),
        },
      };
    });

    return NextResponse.json(
      { matches },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  } catch (error) {
    console.error("Unable to load mutual matches:", error);
    return NextResponse.json(
      { error: "Unable to load mutual matches." },
      { status: 500, headers: NO_STORE_HEADERS },
    );
  }
}
