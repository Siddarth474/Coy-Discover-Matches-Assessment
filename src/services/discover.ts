import { api } from "../lib/api";
import { SwipeAction } from "../utils/constant";

export interface DiscoverProfile {
  id: string;
  name: string;
  age: number;
  photoUrl: string;
  bio: string;
  city: string;
  interests: string[];
}

export interface FeedResponse {
  profiles: DiscoverProfile[];
}

export interface SwipeRequest {
  targetId: string;
  action: SwipeAction;
}

export interface MatchCreatedResponse {
  matched: true;
  match: {
    id: string;
    profile: DiscoverProfile;
    currentUser: DiscoverProfile;
  };
}

export interface NoMatchResponse {
  matched: false;
}

export type SwipeResponse = MatchCreatedResponse | NoMatchResponse;

export interface MatchItem {
  id: string;
  matchedAt: string;
  profile: DiscoverProfile;
}

export interface MatchesResponse {
  matches: MatchItem[];
}

export async function getDiscoverFeed(): Promise<FeedResponse> {
  const { data } = await api.get<FeedResponse>("/feed");
  return data;
}

export async function submitSwipe(
  swipe: SwipeRequest,
): Promise<SwipeResponse> {
  const { data } = await api.post<SwipeResponse>("/swipe", swipe);
  return data;
}

export async function getMatches(): Promise<MatchesResponse> {
  const { data } = await api.get<MatchesResponse>("/matches");
  return data;
}
