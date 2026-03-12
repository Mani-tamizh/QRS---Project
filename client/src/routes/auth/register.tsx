import { createFileRoute } from "@tanstack/react-router";
import RegisterForm from "../../features/auth/RegisterForm";
export const Route = createFileRoute("/auth/register")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted">
      <RegisterForm/>
    </div>
  );
}
