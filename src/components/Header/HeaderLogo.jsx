import Logo from "@/components/ui/Logo";
import { Link } from "react-router-dom";

function HeaderLogo() {
  return (
    <div className="flex items-center">
      <Link to="/" className="flex items-center gap-2">
        <Logo />

        <span className="text-2xl font-semibold text-foreground">
          Signet
        </span>
      </Link>
    </div>
  );
}

export default HeaderLogo;
