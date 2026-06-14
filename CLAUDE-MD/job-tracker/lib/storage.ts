import { Application } from "@/types";

const STORAGE_KEY = "job-applications";

/** Get all applications from localStorage */
export function getApplications(): Application[] {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];

  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

/** Save all applications to localStorage */
function saveApplications(apps: Application[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
}

/** Create a new application */
export function addApplication(app: Omit<Application, "id" | "appliedAt" | "updatedAt">): Application {
  const newApp: Application = {
    ...app,
    id: crypto.randomUUID(),
    appliedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const apps = getApplications();
  apps.push(newApp);
  saveApplications(apps);

  return newApp;
}

/** Update an existing application */
export function updateApplication(id: string, updates: Partial<Omit<Application, "id" | "appliedAt">>): Application | null {
  const apps = getApplications();
  const app = apps.find(a => a.id === id);

  if (!app) return null;

  const updated: Application = {
    ...app,
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  const idx = apps.findIndex(a => a.id === id);
  apps[idx] = updated;
  saveApplications(apps);

  return updated;
}

/** Delete an application */
export function deleteApplication(id: string): boolean {
  const apps = getApplications();
  const filtered = apps.filter(a => a.id !== id);

  if (filtered.length === apps.length) return false;

  saveApplications(filtered);
  return true;
}
