import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

type SiteHeaderProps = {
  overlay?: boolean;
};

const SiteHeader = ({ overlay = false }: SiteHeaderProps) => {
  const { pathname } = useLocation();
  const isDemo = pathname === "/demo" || pathname === "/demo/";
  const isHome = pathname === "/";

  return (
    <header
      className={
        overlay
          ? "absolute top-0 left-0 right-0 z-20"
          : "relative z-20 border-b border-border bg-background"
      }
    >
      <div className="px-6 py-5 md:py-6 flex items-center justify-between gap-4 max-w-7xl mx-auto w-full">
        <Link to="/" aria-label="GridForge Energy home" className="shrink-0">
          <img src={logo} alt="GridForge Energy" className="h-20 sm:h-24 md:h-32 w-auto" />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-6 md:gap-8 text-sm text-muted-foreground">
          {isHome ? (
            <a href="#problem" className="hover:text-foreground transition-colors">
              Problem
            </a>
          ) : (
            <Link to="/#problem" className="hover:text-foreground transition-colors">
              Problem
            </Link>
          )}
          <Link
            to="/demo"
            aria-current={isDemo ? "page" : undefined}
            className={isDemo ? "font-medium text-foreground" : "hover:text-foreground transition-colors"}
          >
            Demo
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default SiteHeader;