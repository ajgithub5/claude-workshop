export interface Application {
  id: string;
  company: string;
  role: string;
  status: "applied" | "interview" | "offer" | "rejected";
  notes?: string;
  appliedAt: string; // ISO date string
  updatedAt: string; // ISO date string
}
