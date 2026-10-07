import { FaLinkedinIn, FaGithub, FaDiscord } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function SocialIcons() {

    const socials = [
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    to: "https://linkedin.com/...",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    to: "https://github.com/...",
  },
  {
    name: "X",
    icon: FaXTwitter,
    to: "/",
  },
  {
    name: "Discord",
    icon: FaDiscord,
    to: "/",
  },
];

  return (
    <div className="flex mt-4 sm:justify-center sm:mt-0 gap-3">
        {socials.map((social) => {
            const Icon = social.icon;

            return (
                <a
                key={social.name}
                href={social.to}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-muted-foreground hover:text-foreground"
                >
                <Icon className="h-5 w-5" />
                </a>
            );
        })}
      </div>
  );
}

export default SocialIcons;
