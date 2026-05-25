import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckSquare, ListTodo, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageShell } from "@/components/layout/page-shell";
import { cn } from "@/lib/utils";
import { getServerSession } from "@/lib/session";

export default async function HomePage() {
  const session = await getServerSession();

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <PageShell centered className="px-4 py-16">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-10 text-center">
        <div className="neon-glow-purple flex size-20 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-purple to-neon-green">
          <CheckSquare
            className="size-10 text-white"
            strokeWidth={2}
          />
        </div>

        <div className="space-y-5">
          <p className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-neon-green uppercase">
            <Sparkles className="size-3.5" />
            <ListTodo className="size-3.5" />
            Task management
          </p>
          <h1 className="font-heading text-5xl font-bold tracking-tight sm:text-6xl">
            <span className="text-gradient">Tasklume</span>
          </h1>
          <p className="mx-auto max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            A modern workspace with neon clarity. Every pattern you learn is
            saved in{" "}
            <span className="font-semibold text-neon-green">docs/</span> for your
            next project.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/register"
            className={cn(buttonVariants({ size: "lg" }), "min-w-[140px]")}
          >
            Get started
          </Link>
          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "min-w-[140px]"
            )}
          >
            Sign in
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
