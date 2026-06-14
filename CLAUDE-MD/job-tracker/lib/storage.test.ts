import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  getApplications,
  addApplication,
  updateApplication,
  deleteApplication,
} from "./storage";
import { Application } from "@/types";

describe("storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe("getApplications", () => {
    it("returns empty array when no data stored", () => {
      const apps = getApplications();
      expect(apps).toEqual([]);
    });

    it("returns stored applications", () => {
      const app = addApplication({
        company: "Google",
        role: "Engineer",
        status: "applied",
      });

      const apps = getApplications();
      expect(apps).toHaveLength(1);
      expect(apps[0].company).toBe("Google");
    });
  });

  describe("addApplication", () => {
    it("creates new application with generated ID", () => {
      const app = addApplication({
        company: "Google",
        role: "Engineer",
        status: "applied",
      });

      expect(app.id).toBeDefined();
      expect(app.company).toBe("Google");
      expect(app.role).toBe("Engineer");
      expect(app.status).toBe("applied");
    });

    it("sets appliedAt and updatedAt timestamps", () => {
      const before = new Date();
      const app = addApplication({
        company: "Google",
        role: "Engineer",
        status: "applied",
      });
      const after = new Date();

      expect(app.appliedAt).toBeDefined();
      expect(app.updatedAt).toBeDefined();
      expect(new Date(app.appliedAt).getTime()).toBeGreaterThanOrEqual(before.getTime());
      expect(new Date(app.updatedAt).getTime()).toBeLessThanOrEqual(after.getTime());
    });

    it("persists to localStorage", () => {
      const app = addApplication({
        company: "Google",
        role: "Engineer",
        status: "applied",
      });

      const apps = getApplications();
      expect(apps).toContainEqual(app);
    });
  });

  describe("updateApplication", () => {
    it("updates existing application", () => {
      const app = addApplication({
        company: "Google",
        role: "Engineer",
        status: "applied",
      });

      const updated = updateApplication(app.id, { status: "interview" });

      expect(updated).toBeDefined();
      expect(updated?.status).toBe("interview");
      expect(updated?.company).toBe("Google");
    });

    it("returns null if application not found", () => {
      const result = updateApplication("nonexistent", { status: "interview" });
      expect(result).toBeNull();
    });

    it("updates updatedAt timestamp", () => {
      const app = addApplication({
        company: "Google",
        role: "Engineer",
        status: "applied",
      });

      const updated = updateApplication(app.id, { status: "interview" });

      expect(updated?.updatedAt).toBeDefined();
      expect(new Date(updated?.updatedAt || "").getTime()).toBeGreaterThanOrEqual(
        new Date(app.updatedAt).getTime()
      );
    });
  });

  describe("deleteApplication", () => {
    it("deletes application by ID", () => {
      const app = addApplication({
        company: "Google",
        role: "Engineer",
        status: "applied",
      });

      const deleted = deleteApplication(app.id);

      expect(deleted).toBe(true);
      expect(getApplications()).toHaveLength(0);
    });

    it("returns false if application not found", () => {
      const deleted = deleteApplication("nonexistent");
      expect(deleted).toBe(false);
    });
  });
});
