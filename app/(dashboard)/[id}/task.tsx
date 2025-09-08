"use client";

import { useParams } from "next/navigation";
import { useState } from "react";

export default function TaskDetailPage() {
  const { id } = useParams();
  const [title, setTitle] = useState("Sample Task");
  const [completed, setCompleted] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      fetch(`/api/tasks/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, completed }),
      })
        .then((res) => {
          if (!res.ok) throw new Error("Failed to update task");
          return res.json();
        })
        .then((data) => {
          alert("Task updated ✅");
        })
        .catch((err) => {
          alert("Error: " + err.message);
        });
    } catch (err: any) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Task Details</h1>
      <form onSubmit={handleSave} className="space-y-4 max-w-md">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          <span>Completed</span>
        </label>
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
