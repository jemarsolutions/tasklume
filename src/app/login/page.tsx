import { AuthForm } from "@/components/auth/auth-form";
import { PageShell } from "@/components/layout/page-shell";

export default function LoginPage() {
  return (
    <PageShell centered className="px-4 py-12">
      <AuthForm mode="login" />
    </PageShell>
  );
}
