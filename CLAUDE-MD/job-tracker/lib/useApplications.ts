"use client";

import { useState, useEffect, useCallback } from "react";
import { Application } from "@/types";
import {
  getApplications,
  addApplication as storageAdd,
  updateApplication as storageUpdate,
  deleteApplication as storageDel,
} from "./storage";

export function useApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load from storage on mount
  useEffect(() => {
    setApplications(getApplications());
    setIsLoading(false);
  }, []);

  const add = useCallback((app: Omit<Application, "id" | "appliedAt" | "updatedAt">) => {
    const newApp = storageAdd(app);
    setApplications(prev => [...prev, newApp]);
    return newApp;
  }, []);

  const update = useCallback((id: string, updates: Partial<Omit<Application, "id" | "appliedAt">>) => {
    const updated = storageUpdate(id, updates);
    if (updated) {
      setApplications(prev => prev.map(app => (app.id === id ? updated : app)));
    }
    return updated;
  }, []);

  const remove = useCallback((id: string) => {
    const deleted = storageDel(id);
    if (deleted) {
      setApplications(prev => prev.filter(app => app.id !== id));
    }
    return deleted;
  }, []);

  return {
    applications,
    isLoading,
    add,
    update,
    remove,
  };
}
