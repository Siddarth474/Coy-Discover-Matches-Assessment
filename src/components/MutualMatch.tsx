"use client";

import { Heart, X } from "lucide-react";
import { motion } from "motion/react";
import type { MatchCreatedResponse } from "../services/discover";
import Image from "next/image";

interface MutualMatchProps {
  match: MatchCreatedResponse["match"];
  onContinue: () => void;
}

export function MutualMatch({ match, onContinue }: MutualMatchProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center bg-foreground/25 p-5 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="match-title"
    >
      <motion.section
        className="relative w-full max-w-sm rounded-3xl border-2 border-border bg-card p-6 text-center shadow-hard"
        initial={{ opacity: 0, scale: 0.9, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ type: "spring", stiffness: 360, damping: 25 }}
      >
        <button
          type="button"
          onClick={onContinue}
          aria-label="Close match dialog"
          className="absolute right-3 top-3 grid size-9 place-items-center rounded-full text-muted outline-none transition hover:bg-secondary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <X aria-hidden="true" className="size-5" strokeWidth={2.5} />
        </button>

        <div
          className="mx-auto mb-5 flex h-20 items-center justify-center"
          aria-hidden="true"
        >
          <Image
            src={match.currentUser.photoUrl}
            alt=""
            width={68}
            height={68}
            className="size-17 -rotate-6 rounded-full border-2 border-border object-cover"
          />
          <div className="relative -mx-3 z-10 grid size-11 place-items-center rounded-full border-2 border-border bg-primary shadow-hard">
            <Heart
              className="size-5 fill-card text-foreground"
              strokeWidth={2.5}
            />
          </div>
          <Image
            src={match.profile.photoUrl}
            alt=""
            width={68}
            height={68}
            className="size-17 rotate-6 rounded-full border-2 border-border object-cover"
          />
        </div>

        <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
          Mutual crush
        </p>
        <h2
          id="match-title"
          className="mt-1 text-3xl font-black tracking-tight text-foreground"
        >
          It&apos;s a match!
        </h2>
        <p className="mt-3 text-muted">
          You and {match.profile.name} liked each other. Say hi when you&apos;re
          ready.
        </p>

        <button
          type="button"
          onClick={onContinue}
          className="mt-6 w-full rounded-full border-2 border-border bg-primary px-5 py-3 font-extrabold text-foreground shadow-hard outline-none transition hover:translate-x-px hover:translate-y-px hover:shadow-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Keep discovering
        </button>
      </motion.section>
    </motion.div>
  );
}
