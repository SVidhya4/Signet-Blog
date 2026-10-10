import darkLogo from "@/assets/logo-dark.png";
import lightLogo from "@/assets/logo-light.png";
import { useResolvedTheme } from "@/hooks/useResolvedTheme";

function Logo({ className = "size-10" }) {
  const theme = useResolvedTheme();

  return (
    <img
      src={theme === "dark" ? darkLogo : lightLogo}
      alt="Signet"
      className={className}
    />
  );
}

export default Logo;