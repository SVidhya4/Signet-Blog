import darkLogo from "@/assets/logo-dark.png";
import lightLogo from "@/assets/logo-light.png";

function Logo({
  className = "size-10",
}) {
  return (
    <div>
      <img src={lightLogo} alt="Signet" className={`block dark:hidden ${className}`} />

      <img src={darkLogo} alt="Signet" className={`hidden dark:block ${className}`} />
    </div>
  );
}

export default Logo;
