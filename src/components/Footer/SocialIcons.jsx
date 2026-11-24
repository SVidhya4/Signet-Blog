import { FaLinkedinIn, FaGithub, FaDiscord } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function SocialIcons() {

    const socials = [
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    to: "https://www.linkedin.com/in/sri-vidhya-p-917619291/",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    to: "https://github.com/SVidhya4/",
  },
  {
    name: "X",
    icon: FaXTwitter,
    to: "https://x.com/",
  },
  {
    name: "Discord",
    icon: FaDiscord,
    to: "https://discord.com/",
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
