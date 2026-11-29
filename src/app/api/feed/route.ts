import { NextResponse } from "next/server";
import { DEMO_USER_ID } from "../../../utils/constant";
import { prisma } from "../../../lib/prisma";

type FeedProfile = {
  id: string;
  name: string;
  age: number;
  photoUrl: string;
  bio: string;
  city: string;
  interests: string[];
};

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
        { error: "Unable to load the feed." },
        { status: 500, headers: { "Cache-Control": "no-store" } },
      );
    }

    const users = await prisma.user.findMany({
      where: {
        id: { not: DEMO_USER_ID },
        swipesReceived: { none: { swiperId: DEMO_USER_ID } },
      },
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
      select: {
        id: true,
        name: true,
        age: true,
        photoUrl: true,
        bio: true,
        city: true,
        interests: true,
      },
    });

    const profiles: FeedProfile[] = users.map((user) => ({
      ...user,
      interests: parseInterests(user.interests),
    }));

    return NextResponse.json(
      { profiles },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Unable to load discovery feed:", error);
    return NextResponse.json(
      { error: "Unable to load the feed." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
