// src/components/ProtectedRoute.tsx
import { Navigate } from "react-router-dom";
import { useSnapshot } from "valtio";
import { authStore } from "../mocks/store/authStore.mock";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const snap = useSnapshot(authStore);

  const isAuthenticated =
    !!snap.token &&
    !!snap.expiresAt &&
    Date.now() < snap.expiresAt;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
