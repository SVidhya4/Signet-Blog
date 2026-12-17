import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import Logo from "@/components/ui/Logo";
import LoginCard from "@/components/LoginCard/LoginCard";
import { useSelector } from "react-redux";

export default function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const authStatus = useSelector((state) => state.auth.status);
  const destination = location.state?.from || "/";

  if (authStatus === "authenticated") {
    return <Navigate to={destination} replace />;
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link to="/" className="flex items-center gap-2 self-center">
          <Logo className="size-6" />
          <span className="text-xl font-semibold tracking-tight">Signet</span>
        </Link>

        <LoginCard
          onLoginSuccess={() => {
            navigate(destination, { replace: true });
          }}
        />
      </div>
    </div>
  );
}