"use client";

import { useEffect, useRef, useState } from "react";
import { Heart, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type Variants,
} from "motion/react";
import { MutualMatch } from "../../../components/MutualMatch";
import ProfileCard from "../../../components/ProfileCard";
import { getApiErrorMessage } from "../../../lib/api";
import {
  getDiscoverFeed,
  submitSwipe,
  type DiscoverProfile,
  type MatchCreatedResponse,
} from "../../../services/discover";
import { SwipeAction } from "../../../utils/constant";

const cardVariants: Variants = {
  initial: { opacity: 0, scale: 0.97, y: 12 },
  visible: { opacity: 1, scale: 1, x: 0, y: 0 },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * 520,
    rotate: direction * 12,
  }),
};

export default function DiscoverPage() {
  const [profiles, setProfiles] = useState<DiscoverProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [match, setMatch] = useState<MatchCreatedResponse["match"] | null>(null);
  const [swipeDirection, setSwipeDirection] = useState<1 | -1>(1);
  const isSubmittingRef = useRef(false);
  const dragX = useMotionValue(0);
  const likeOpacity = useTransform(dragX, [0, 110], [0, 1]);
  const passOpacity = useTransform(dragX, [-110, 0], [1, 0]);

  useEffect(() => {
    let isCurrent = true;

    void getDiscoverFeed()
      .then(({ profiles }) => {
        if (isCurrent) setProfiles(profiles);
      })
      .catch((error: unknown) => {
        if (isCurrent) {
          setError(
            getApiErrorMessage(error, "Unable to load Discover right now."),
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

  const retryLoadFeed = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const { profiles } = await getDiscoverFeed();
      setProfiles(profiles);
    } catch (error) {
      setError(getApiErrorMessage(error, "Unable to load Discover right now."));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwipe = async (action: SwipeAction) => {
    const activeProfile = profiles[0];
    if (!activeProfile || isSubmittingRef.current) return;

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await submitSwipe({
        targetId: activeProfile.id,
        action,
      });

      setSwipeDirection(action === "LIKE" ? 1 : -1);
      setProfiles((currentProfiles) => currentProfiles.slice(1));

      if (response.matched) {
        setMatch(response.match);
      }
    } catch (error) {
      setError(getApiErrorMessage(error, "Unable to save your swipe."));
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const activeProfile = profiles[0];

  if (isLoading) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center pb-7 pt-4">
        <p className="font-semibold text-primary" role="status">
          Finding people for you...
        </p>
      </div>
    );
  }

  if (error && !activeProfile) {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 pb-7 pt-4 text-center">
        <p className="font-semibold text-foreground">{error}</p>
        <button
          type="button"
          onClick={retryLoadFeed}
          className="rounded-full border-2 border-border bg-primary px-5 py-2 font-bold text-foreground shadow-hard outline-none transition hover:translate-x-px hover:translate-y-px hover:shadow-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!activeProfile && !isSubmitting) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center pb-7 pt-4 text-center">
        <p className="rounded-2xl border-2 border-border bg-primary px-6 py-4 font-bold text-black shadow-hard">
          You&apos;ve seen everyone for now.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex min-h-0 flex-1 flex-col pb-5 pt-3 md:pb-6 md:pt-4">
        {error && (
          <p className="mb-2 text-center text-sm font-semibold text-primary" role="alert">
            {error}
          </p>
        )}

        <div className="flex min-h-0 flex-1 items-center justify-center md:gap-6">
          <button
            type="button"
            onClick={() => void handleSwipe(SwipeAction.PASS)}
            disabled={isSubmitting}
            aria-label={`Pass ${activeProfile?.name ?? "profile"}`}
            className="hidden size-14 shrink-0 place-items-center rounded-full border-2 border-border bg-secondary text-foreground shadow-hard outline-none transition hover:translate-x-px hover:translate-y-px hover:shadow-none disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:grid"
          >
            <X aria-hidden="true" className="size-6" strokeWidth={3} />
          </button>

          <div className="relative h-full md:max-h-170 min-h-0 w-full max-w-md flex-1">
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-5 top-5 z-10 rounded-full border-2 border-border bg-primary px-3 py-1 text-sm font-black text-foreground"
              style={{ opacity: likeOpacity }}
            >
              LIKE
            </motion.div>
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-5 z-10 rounded-full border-2 border-border bg-secondary px-3 py-1 text-sm font-black text-foreground"
              style={{ opacity: passOpacity }}
            >
              PASS
            </motion.div>

            <AnimatePresence
              initial={false}
              mode="wait"
              custom={swipeDirection}
              onExitComplete={() => {
                isSubmittingRef.current = false;
                setIsSubmitting(false);
              }}
            >
              {activeProfile && (
                <motion.div
                  key={activeProfile.id}
                  className="h-full w-full touch-pan-y"
                  custom={swipeDirection}
                  variants={cardVariants}
                  initial="initial"
                  animate="visible"
                  exit="exit"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  style={{ x: dragX }}
                  drag={isSubmitting ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  dragSnapToOrigin
                  onDragEnd={(_, info) => {
                    const shouldLike =
                      info.offset.x > 110 || info.velocity.x > 700;
                    const shouldPass =
                      info.offset.x < -110 || info.velocity.x < -700;

                    if (shouldLike) {
                      void handleSwipe(SwipeAction.LIKE);
                    } else if (shouldPass) {
                      void handleSwipe(SwipeAction.PASS);
                    }
                  }}
                >
                  <ProfileCard profile={activeProfile} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => void handleSwipe(SwipeAction.LIKE)}
            disabled={isSubmitting}
            aria-label={`Like ${activeProfile?.name ?? "profile"}`}
            className="hidden size-14 shrink-0 place-items-center rounded-full border-2 border-border bg-primary text-foreground shadow-hard outline-none transition hover:translate-x-px hover:translate-y-px hover:shadow-none disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:grid"
          >
            <Heart aria-hidden="true" className="size-7 fill-card" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {match && (
          <MutualMatch match={match} onContinue={() => setMatch(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
