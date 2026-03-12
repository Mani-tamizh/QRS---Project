import { createFileRoute } from "@tanstack/react-router";
import LoginForm from "../../features/auth/LoginForm";
export const Route = createFileRoute("/auth/login")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted">
      <LoginForm />
    </div>
  );
}
