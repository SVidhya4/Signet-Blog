import { Link } from "react-router-dom";
import Logo from "@/components/ui/Logo";

function FooterLogo() {
  return (
    <div className="mb-6 md:mb-0">
        <Link className="flex items-center gap-2" to="/">
            <Logo />
            <span className="text-heading self-center text-2xl font-semibold whitespace-nowrap">Signet</span>
        </Link>
    </div>
  )
}

export default FooterLogo