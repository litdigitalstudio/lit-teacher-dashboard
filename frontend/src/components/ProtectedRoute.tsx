import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Loading from "./Loading";
import { useContext } from "react";
import { ClientConfigContext } from "../context/ClientConfigContext.context";

export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const clientConfig = useContext(ClientConfigContext);

  // Show loading spinner if config is not ready
  if (!clientConfig || !clientConfig.isConfigReady) {
    return <Loading />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
