"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import ProfileCard from "../../../components/ProfileCard";
import { getApiErrorMessage } from "../../../lib/api";
import { getMatches, type MatchItem } from "../../../services/discover";

export default function MatchesPage() {
  const [matches, setMatches] = useState<MatchItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMatch, setSelectedMatch] = useState<MatchItem | null>(null);

  useEffect(() => {
    let isCurrent = true;

    void getMatches()
      .then(({ matches }) => {
        if (isCurrent) setMatches(matches);
      })
      .catch((err: unknown) => {
        if (isCurrent) {
          setError(
            getApiErrorMessage(err, "Unable to load your matches right now."),
          );
        }
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedMatch) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedMatch(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedMatch]);

  const retryLoadMatches = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const { matches } = await getMatches();
      setMatches(matches);
    } catch (err) {
      setError(
        getApiErrorMessage(err, "Unable to load your matches right now."),
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="no-scrollbar -mx-1 min-h-0 flex-1 overflow-y-auto px-1 py-4">
        <div className="mb-4 flex items-center justify-between">
          <div className="h-8 w-28 animate-pulse rounded-lg bg-secondary/70" />
          <div className="h-7 w-10 animate-pulse rounded-full bg-secondary/70" />
        </div>
        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="aspect-4/5 animate-pulse rounded-2xl border-2 border-border/30 bg-secondary/40"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 pb-7 pt-4 text-center">
        <p className="font-semibold text-foreground" role="alert">
          {error}
        </p>
        <button
          type="button"
          onClick={retryLoadMatches}
          className="rounded-full border-2 border-border bg-primary px-5 py-2 font-bold text-foreground shadow-hard outline-none transition hover:translate-x-px hover:translate-y-px hover:shadow-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Try again
        </button>
      </div>
    );
  }

  if (matches.length === 0) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center pb-7 pt-4 text-center">
        <div className="max-w-xs rounded-3xl border-2 border-border bg-card p-6 shadow-hard">
          <div className="mx-auto mb-3 grid size-12 place-items-center rounded-full border-2 border-border bg-secondary">
            <Heart
              aria-hidden="true"
              className="size-6 text-primary"
              strokeWidth={2.5}
            />
          </div>
          <h1 className="text-xl font-extrabold text-foreground">
            No matches yet
          </h1>
          <p className="mt-1.5 text-sm font-medium text-muted">
            Keep swiping in Discover to find people who like you back.
          </p>
          <Link
            href="/discover"
            className="mt-5 inline-flex items-center justify-center rounded-full border-2 border-border bg-primary px-5 py-2.5 text-sm font-extrabold text-foreground shadow-hard outline-none transition hover:translate-x-px hover:translate-y-px hover:shadow-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Go to Discover
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="no-scrollbar -mx-1 min-h-0 flex-1 overflow-y-auto px-1 py-4">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h1 className="text-2xl font-black tracking-tight text-foreground">
            Matches
          </h1>
          <span className="rounded-full border-2 border-border bg-secondary px-3 py-0.5 text-xs font-extrabold text-foreground shadow-hard">
            {matches.length}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3.5 pb-2 md:grid-cols-3 md:gap-4">
          {matches.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedMatch(item)}
              aria-label={`View ${item.profile.name}'s profile`}
              className="group flex flex-col overflow-hidden rounded-2xl border-2 border-border bg-card text-left shadow-hard outline-none transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <div className="relative aspect-4/5 w-full overflow-hidden border-b-2 border-border bg-secondary/30">
                <Image
                  src={item.profile.photoUrl}
                  alt={`${item.profile.name}'s profile`}
                  width={320}
                  height={400}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-2.5 sm:p-3">
                <p className="truncate text-sm font-extrabold text-foreground sm:text-base">
                  {item.profile.name}, {item.profile.age}
                </p>
                <div className="mt-0.5 flex items-center gap-1 text-muted">
                  <MapPin
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-foreground"
                    strokeWidth={2.5}
                  />
                  <span className="truncate text-xs font-semibold">
                    {item.profile.city}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedMatch && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMatch(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedMatch.profile.name}'s full profile`}
          >
            <motion.div
              className="relative flex h-[min(82dvh,640px)] w-full max-w-md flex-col"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedMatch(null)}
                aria-label="Close profile details"
                className="absolute -right-2 -top-2 z-20 grid size-10 place-items-center rounded-full border-2 border-border bg-card text-foreground shadow-hard outline-none transition hover:bg-secondary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <X aria-hidden="true" className="size-5" strokeWidth={2.5} />
              </button>

              <ProfileCard profile={selectedMatch.profile} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
