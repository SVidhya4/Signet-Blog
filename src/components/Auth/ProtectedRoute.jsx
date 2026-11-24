import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import DashboardPageSkeleton from "@/components/Loaders/DashboardPageSkeleton";

function ProtectedRoute() {
  const status = useSelector((state) => state.auth.status);
  const location = useLocation();

  if (status === "initializing") {
    return <DashboardPageSkeleton />;
  }

  if (status === "unauthenticated") {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
