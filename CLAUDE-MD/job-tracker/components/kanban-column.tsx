"use client";

import { useState } from "react";
import { Application } from "@/types";
import { ApplicationCard } from "./application-card";

interface KanbanColumnProps {
  title: string;
  status: Application["status"];
  applications: Application[];
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Application["status"]) => void;
}

export function KanbanColumn({
  title,
  status,
  applications,
  onDelete,
  onStatusChange,
}: KanbanColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const columnApps = applications.filter(app => app.status === status);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const appId = e.dataTransfer.getData("applicationId");
    if (appId) {
      onStatusChange(appId, status);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex flex-col rounded-xl p-3 sm:p-4 min-h-96 flex-1 min-w-64 transition-all duration-200 border ${
        isDragOver
          ? "bg-blue-50 dark:bg-blue-950 border-2 border-blue-400 dark:border-blue-500 shadow-lg"
          : "bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm dark:shadow-lg"
      }`}
    >
      <div className="mb-3 sm:mb-4 pb-3 border-b border-gray-100 dark:border-gray-700">
        <h2 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">{title}</h2>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">{columnApps.length} {columnApps.length === 1 ? "application" : "applications"}</p>
      </div>

      <div className="flex flex-col gap-2 sm:gap-3 flex-1">
        {columnApps.length === 0 ? (
          <div className="flex items-center justify-center py-8">
            <p className="text-sm text-gray-400 dark:text-gray-500 text-center">No applications</p>
          </div>
        ) : (
          columnApps.map(app => (
            <ApplicationCard
              key={app.id}
              app={app}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
              onDragStart={(e) => {
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("applicationId", app.id);
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}
