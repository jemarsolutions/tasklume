import { redirect } from "next/navigation";
import { AppHeader } from "@/components/layout/app-header";
import { TaskDashboard } from "@/components/tasks/task-dashboard";
import { getServerSession } from "@/lib/session";
import { getTasksByUserId } from "@/lib/tasks";

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session?.user) {
    redirect("/login");
  }

  const tasks = await getTasksByUserId(session.user.id);

  return (
    <div className="page-surface flex min-h-full flex-1 flex-col">
      <AppHeader userName={session.user.name} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-10">
        <TaskDashboard initialTasks={tasks} />
      </main>
    </div>
  );
}
