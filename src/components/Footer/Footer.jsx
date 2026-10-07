import FooterLogo from "./FooterLogo";
import Copyright from "./Copyright";
import SocialIcons from "./SocialIcons";
import LinkGroup from "./LinkGroup";

function Footer() {
  const footerSections = [
    {
      title: "Explore",
      links: [
        { name: "Home", to: "/" },
        { name: "Categories", to: "/categories" },
        { name: "About", to: "/about" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Programming", to: "/category/programming" },
        { name: "AI & Machine Learning", to: "/category/ai-machine-learning" },
        { name: "Web Development", to: "/category/web-development" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", to: "/privacy" },
        { name: "Terms & Conditions", to: "/terms" },
      ],
    },
  ];

  return (
    <footer className="bg-neutral-primary-soft">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
        <div className="md:flex md:justify-between">
          <FooterLogo />
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
            {footerSections.map((section) => (
              <LinkGroup
                key={section.title}
                title={section.title}
                links={section.links}
              />
            ))}
          </div>
        </div>
        <hr className="my-6 border-default sm:mx-auto lg:my-8" />
        <div className="sm:flex sm:items-center sm:justify-between">
          <Copyright />
          <SocialIcons />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
