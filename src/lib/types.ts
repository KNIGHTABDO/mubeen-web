export type Match = {
  reciter: string;
  similarity: number;
  votes?: number;
  avgSim?: number;
};

export type IdentifyResponse = {
  found: boolean;
  matches: Match[];
  reviewSaved: boolean;
  submissionId?: string;
  message: string;
};

export type ReviewItem = {
  id: string;
  createdAt: string;
  originalFilename: string;
  status: "pending" | "indexed" | "deleted";
  reason: string;
  topCandidate?: Match | null;
};

