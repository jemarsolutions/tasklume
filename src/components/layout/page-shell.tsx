import { cn } from "@/lib/utils";

type PageShellProps = {
  children: React.ReactNode;
  className?: string;
  centered?: boolean;
};

export function PageShell({
  children,
  className,
  centered = false,
}: PageShellProps) {
  return (
    <div
      className={cn(
        "page-surface flex min-h-full flex-1 flex-col",
        centered && "items-center justify-center",
        className
      )}
    >
      {children}
    </div>
  );
}
