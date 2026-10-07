
import HeaderLogo from "./HeaderLogo";
import NavMenu from "./NavMenu";
import Search from "./Search";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";

function Header() {
  return (
    <header
      className="
    sticky top-0 z-50
    w-full
    border-b border-black/5 dark:border-white/10
    bg-white/70 dark:bg-gray-950/70
    backdrop-blur-xl
  "
    >
      <div
        className="
      mx-auto flex max-w-screen-xl
      items-center justify-between
      px-5 py-4
      lg:px-6
      md:py-5
    "
      >
        <HeaderLogo />

        <NavMenu />

        <div className="flex items-center gap-3">
          <Search />
          <ThemeToggle />
          <UserMenu />
        </div>
      </div>
    </header>
  );
}

export default Header;
