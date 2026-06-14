"use client";

import { useState } from "react";
import { Application } from "@/types";
import { KanbanColumn } from "./kanban-column";
import { AddApplicationModal } from "./add-application-modal";
import { useTheme } from "@/lib/theme-context";

interface KanbanBoardProps {
  applications: Application[];
  onAdd: (app: Omit<Application, "id" | "appliedAt" | "updatedAt">) => void;
  onUpdate: (id: string, updates: Partial<Omit<Application, "id" | "appliedAt">>) => void;
  onDelete: (id: string) => void;
}

const STATUSES: Array<{ value: Application["status"]; label: string }> = [
  { value: "applied", label: "Applied" },
  { value: "interview", label: "Interview" },
  { value: "offer", label: "Offer" },
  { value: "rejected", label: "Rejected" },
];

export function KanbanBoard({
  applications,
  onAdd,
  onUpdate,
  onDelete,
}: KanbanBoardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="border-b border-gray-200 dark:border-gray-800 p-3 sm:p-4 backdrop-blur-sm bg-white/95 dark:bg-gray-900/95 sticky top-0 z-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
            Job Applications
          </h1>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={toggleTheme}
              className="flex-shrink-0 p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200 border border-gray-200 dark:border-gray-700"
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white rounded-lg font-medium hover:shadow-lg hover:from-blue-700 hover:to-blue-800 dark:hover:from-blue-600 dark:hover:to-blue-700 transition-all duration-200 text-sm sm:text-base"
            >
              + New Application
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-3 sm:p-4 bg-gradient-to-br from-gray-50 dark:from-gray-900 to-white dark:to-gray-800">
        <div className="flex gap-3 sm:gap-4 min-h-full">
          {STATUSES.map(status => (
            <KanbanColumn
              key={status.value}
              title={status.label}
              status={status.value}
              applications={applications}
              onDelete={onDelete}
              onStatusChange={(id, newStatus) =>
                onUpdate(id, { status: newStatus })
              }
            />
          ))}
        </div>
      </div>

      <AddApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={onAdd}
      />
    </div>
  );
}
