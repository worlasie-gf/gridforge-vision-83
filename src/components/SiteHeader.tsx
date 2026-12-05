import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

type SiteHeaderProps = {
  overlay?: boolean;
};

const navLinks = [
  { label: "How it works", to: "/how-it-works", activePaths: ["/how-it-works", "/demo"] },
  { label: "Projects", to: "/projects", activePaths: ["/projects"] },
  { label: "Contact", to: "/contact", activePaths: ["/contact"] },
];

const focusRing =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const SiteHeader = ({ overlay = false }: SiteHeaderProps) => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <header
      className={
        overlay
          ? "absolute top-0 left-0 right-0 z-20"
          : "relative z-20 border-b border-border bg-background"
      }
    >
      <div className="px-6 py-5 md:py-6 flex flex-wrap items-center justify-between gap-4 max-w-7xl mx-auto w-full">
        <Link to="/" aria-label="GridForge Energy home" className={`shrink-0 ${focusRing}`}>
          <img src={logo} alt="GridForge Energy" className="h-16 sm:h-24 md:h-32 w-auto" />
        </Link>
        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-5 gap-y-2 md:gap-8 text-sm text-muted-foreground">
          {isHome ? (
            <a href="#platform" className={`hover:text-foreground transition-colors ${focusRing}`}>
              Platform
            </a>
          ) : (
            <Link to="/#platform" className={`hover:text-foreground transition-colors ${focusRing}`}>
              Platform
            </Link>
          )}
          {navLinks.map((item) => {
            const isActive = item.activePaths.includes(pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={`transition-colors ${focusRing} ${
                  isActive ? "text-foreground font-medium" : "hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default SiteHeader;