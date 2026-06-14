"use client";

import { Application } from "@/types";
import { formatDate, getTimeSinceApplied } from "@/lib/utils";

interface ApplicationCardProps {
  app: Application;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Application["status"]) => void;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>) => void;
}

export function ApplicationCard({
  app,
  onDelete,
  onStatusChange,
  onDragStart,
}: ApplicationCardProps) {
  const statusColors = {
    applied: "bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-100",
    interview: "bg-yellow-100 text-yellow-900 dark:bg-yellow-900 dark:text-yellow-100",
    offer: "bg-green-100 text-green-900 dark:bg-green-900 dark:text-green-100",
    rejected: "bg-red-100 text-red-900 dark:bg-red-900 dark:text-red-100",
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-3 sm:p-4 shadow-sm hover:shadow-lg dark:hover:shadow-xl transition-all duration-200 cursor-move hover:border-blue-300 dark:hover:border-blue-600 hover:-translate-y-0.5"
    >
      <div className="flex justify-between items-start gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base truncate">{app.company}</h3>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 truncate">{app.role}</p>
        </div>
        <button
          onClick={() => onDelete(app.id)}
          className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm flex-shrink-0 transition-colors duration-200 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-md p-1"
        >
          ✕
        </button>
      </div>

      {app.notes && (
        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-2 sm:mt-3 italic line-clamp-2">{app.notes}</p>
      )}

      <div className="flex items-center justify-between mt-3 sm:mt-4 gap-2">
        <select
          value={app.status}
          onChange={e => onStatusChange(app.id, e.target.value as Application["status"])}
          className={`text-xs px-2 py-1 rounded-full border-0 cursor-pointer font-medium transition-colors duration-200 ${statusColors[app.status]}`}
        >
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>
        <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0" title={formatDate(app.appliedAt)}>
          {getTimeSinceApplied(app.appliedAt)}
        </span>
      </div>
    </div>
  );
}
