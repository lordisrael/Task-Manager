import TaskList from "../../../components/tasks/TaskList";

export default function TasksPage() {
  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>
      <TaskList />
    </div>
  );
}
