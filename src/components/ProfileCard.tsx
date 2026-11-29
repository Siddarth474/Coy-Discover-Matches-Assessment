"use client";

import {
  MapPin,
  Music2,
  Plane,
  Gamepad2,
  Clapperboard,
  BookOpen,
  Coffee,
  Heart,
  Camera,
  Dumbbell,
  Palette,
  Sparkles,
  Utensils,
} from "lucide-react";
import type { DiscoverProfile } from "../services/discover";
import Image from "next/image";

interface ProfileCardProps {
  profile: DiscoverProfile;
}

const interestIcons = [
  { keywords: ["music", "sing", "concert"], icon: Music2 },
  { keywords: ["travel", "trip", "adventure"], icon: Plane },
  { keywords: ["gaming", "game"], icon: Gamepad2 },
  { keywords: ["movie", "film", "cinema"], icon: Clapperboard },
  { keywords: ["book", "reading"], icon: BookOpen },
  { keywords: ["coffee"], icon: Coffee },
  { keywords: ["photo", "photography"], icon: Camera },
  { keywords: ["fitness", "gym", "workout", "yoga"], icon: Dumbbell },
  { keywords: ["art", "painting"], icon: Palette },
  { keywords: ["food", "cook", "baking", "cuisine", "brunch", "dining"], icon: Utensils },
];

function getInterestIcon(interest: string) {
  const match = interestIcons.find(({ keywords }) =>
    keywords.some((keyword) => interest.toLowerCase().includes(keyword)),
  );

  return match?.icon ?? Sparkles;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <div className="relative mx-auto h-full w-full max-w-md -rotate-1">

      <article className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-3xl border-2 border-border bg-card shadow-hard-lg">
        <div className="relative min-h-48 flex-1 p-2.5 pb-0 sm:min-h-56">
          <div className="relative h-full overflow-hidden rounded-2xl">
            <Image
              src={profile.photoUrl}
              alt={`${profile.name}'s profile`}
              className="h-full w-full object-cover"
              draggable={false}
              loading="eager"
              width={480}
              height={600}
            />
          </div>
        </div>

        {/* Profile details */}
        <div className="relative shrink-0 px-4 pb-3.5 pt-2.5 sm:px-5 sm:pb-4 sm:pt-3">
          {/* Name and heart doodle */}
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
              {profile.name}, {profile.age}
            </h2>

            <Heart
              className="size-6 shrink-0 rotate-15 text-primary sm:size-7"
              strokeWidth={2.5}
            />
          </div>

          {/* Location */}
          <div className="mt-0.5 flex items-center gap-1.5">
            <MapPin
              size={16}
              className="shrink-0 text-foreground"
              strokeWidth={2.5}
            />
            <p className="text-sm font-semibold text-foreground">{profile.city}</p>
          </div>

          {/* Bio */}
          <p className="mt-1.5 line-clamp-3 text-sm font-medium leading-snug text-muted">
            {profile.bio}
          </p>

          {/* Interests */}
          <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
            {profile.interests.map((interest, index) => {
              const Icon = getInterestIcon(interest);

              const colors = [
                "bg-secondary",
                "bg-peach",
                "bg-baby-blue",
                "bg-pale-pink",
              ];

              return (
                <span
                  key={`${interest}-${index}`}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold text-foreground sm:px-3 sm:py-1 sm:text-sm ${colors[index % colors.length]}`}
                >
                  <Icon size={14} strokeWidth={2.5} />
                  <span>{interest}</span>
                </span>
              );
            })}
          </div>
        </div>
      </article>
    </div>
  );
}
