import { useEffect } from "react";
import type { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading, login } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) login();
  }, [isLoading, isAuthenticated, login]);

  if (isLoading || !isAuthenticated) {
    return <p className="p-10 text-ink/70">Checking your session...</p>;
  }

  return <>{children}</>;
}
