"use client";

import { useApplications } from "@/lib/useApplications";
import { KanbanBoard } from "@/components/kanban-board";

export default function Home() {
  const { applications, isLoading, add, update, remove } = useApplications();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <KanbanBoard
      applications={applications}
      onAdd={add}
      onUpdate={update}
      onDelete={remove}
    />
  );
}
