"use client";
import { useEffect, useState } from "react";
import { getTasks, deleteTask } from "@/lib/api";

export default function TaskList() {
  type Task = { _id: string; title: string; description: string };
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    getTasks().then(setTasks).catch(console.error);
  }, []);

  async function handleDelete(id: string) {
    await deleteTask(id);
  setTasks(tasks.filter((t) => t._id !== id));
  }

  return (
    <div>
      {tasks.map((task) => (
        <div key={task._id} className="border p-3 my-2 flex justify-between">
          <div>
            <h3 className="font-bold">{task.title}</h3>
            <p>{task.description}</p>
          </div>
          <button
            onClick={() => handleDelete(task._id)}
            className="text-red-500"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
