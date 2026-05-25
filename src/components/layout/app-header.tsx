"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckSquare, LogOut } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

type AppHeaderProps = {
  userName?: string | null;
};

export function AppHeader({ userName }: AppHeaderProps) {
  const router = useRouter();

  async function handleSignOut() {
    await authClient.signOut();
    toast.success("Signed out");
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-neon-purple/25 bg-card/40 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/dashboard"
          className="font-heading flex items-center gap-2.5 text-lg font-bold tracking-tight"
        >
          <span className="neon-glow-purple flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-neon-purple to-neon-green">
            <CheckSquare className="size-5 text-white" strokeWidth={2.5} />
          </span>
          <span className="text-gradient">Tasklume</span>
        </Link>
        <div className="flex items-center gap-3">
          {userName && (
            <span className="glass-panel hidden rounded-full px-3 py-1 text-sm font-medium text-muted-foreground sm:inline">
              {userName}
            </span>
          )}
          <Button variant="outline" size="sm" onClick={handleSignOut}>
            <LogOut className="size-4" />
            Sign out
          </Button>
        </div>
      </div>
    </header>
  );
}
