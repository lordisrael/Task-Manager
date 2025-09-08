"use client";

import { useAuth } from "../../hooks/useAuth";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gray-800 text-white p-4 flex justify-between">
        <h1 className="font-bold">Dashboard</h1>
        <nav className="space-x-4">
          <a href="/dashboard/tasks">Tasks</a>
          <a href="/dashboard/tasks/new">New Task</a>
          <button onClick={logout} className="ml-4 text-red-400">
            Logout
          </button>
        </nav>
      </header>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
