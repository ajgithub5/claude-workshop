import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ApplicationCard } from "./application-card";
import { Application } from "@/types";

describe("ApplicationCard", () => {
  const mockApp: Application = {
    id: "1",
    company: "Google",
    role: "Senior Engineer",
    status: "applied",
    notes: "Great opportunity",
    appliedAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  };

  it("displays company and role", () => {
    const onDelete = vi.fn();
    const onStatusChange = vi.fn();

    render(
      <ApplicationCard
        app={mockApp}
        onDelete={onDelete}
        onStatusChange={onStatusChange}
      />
    );

    expect(screen.getByText("Google")).toBeInTheDocument();
    expect(screen.getByText("Senior Engineer")).toBeInTheDocument();
  });

  it("displays notes when provided", () => {
    const onDelete = vi.fn();
    const onStatusChange = vi.fn();

    render(
      <ApplicationCard
        app={mockApp}
        onDelete={onDelete}
        onStatusChange={onStatusChange}
      />
    );

    expect(screen.getByText("Great opportunity")).toBeInTheDocument();
  });

  it("calls onDelete when delete button clicked", () => {
    const onDelete = vi.fn();
    const onStatusChange = vi.fn();

    render(
      <ApplicationCard
        app={mockApp}
        onDelete={onDelete}
        onStatusChange={onStatusChange}
      />
    );

    fireEvent.click(screen.getByText("✕"));
    expect(onDelete).toHaveBeenCalledWith("1");
  });

  it("calls onStatusChange when status dropdown changes", () => {
    const onDelete = vi.fn();
    const onStatusChange = vi.fn();

    render(
      <ApplicationCard
        app={mockApp}
        onDelete={onDelete}
        onStatusChange={onStatusChange}
      />
    );

    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "interview" } });

    expect(onStatusChange).toHaveBeenCalledWith("1", "interview");
  });

  it("does not display notes when not provided", () => {
    const appWithoutNotes = { ...mockApp, notes: undefined };
    const onDelete = vi.fn();
    const onStatusChange = vi.fn();

    render(
      <ApplicationCard
        app={appWithoutNotes}
        onDelete={onDelete}
        onStatusChange={onStatusChange}
      />
    );

    expect(screen.queryByText("Great opportunity")).not.toBeInTheDocument();
  });
});
