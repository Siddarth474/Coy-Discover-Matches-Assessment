
export const DEMO_USER_ID = "demo-current-user";

export const SwipeAction = {
  LIKE: "LIKE",
  PASS: "PASS",
} as const;

export type SwipeAction =
  (typeof SwipeAction)[keyof typeof SwipeAction];