import TaskForm from "@/components/tasks/TaskForm";

export default function NewTaskPage() {
  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Create Task</h1>
      <TaskForm />
    </div>
  );
}
