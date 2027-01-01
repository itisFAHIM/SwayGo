export const apiVersion = "v1" as const;

export const crowdLevels = ["quiet", "moderate", "busy", "packed", "unknown"] as const;
export type CrowdLevel = (typeof crowdLevels)[number];

export const seatingLevels = ["plenty", "limited", "full", "unknown"] as const;
export type SeatingLevel = (typeof seatingLevels)[number];

export const noiseLevels = ["quiet", "moderate", "loud", "unknown"] as const;
export type NoiseLevel = (typeof noiseLevels)[number];

export type StatusSource = "community" | "merchant" | "platform_verified";
export type FreshnessLabel = "recent" | "somewhat_recent" | "needs_update";

export interface VenueSummary {
  id: string;
  name: string;
  category: string;
  area: string;
  latitude: number;
  longitude: number;
  statusUpdatedAt: string | null;
  freshness: FreshnessLabel;
}

