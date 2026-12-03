import { Link } from "react-router-dom";
import { useCookieSettings } from "@/components/CookieBanner";
import logoSymbol from "@/assets/logo-symbol.png";

export function LegalFooterLinks() {
  const { openCookieSettings } = useCookieSettings();
  return (
    <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
      <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
      <span aria-hidden="true">·</span>
      <Link to="/terms" className="hover:text-foreground transition-colors">Terms</Link>
      <span aria-hidden="true">·</span>
      <Link to="/security" className="hover:text-foreground transition-colors">Security</Link>
      <span aria-hidden="true">·</span>
      <button type="button" onClick={openCookieSettings} className="hover:text-foreground transition-colors">
        Cookie settings
      </button>
    </nav>
  );
}

export function CompactLegalFooter() {
  return (
    <footer className="border-t border-border py-6 px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 sm:flex-row">
        <LegalFooterLinks />
        <p className="text-xs text-muted-foreground/70">© {new Date().getFullYear()} GridForge Energy Inc.</p>
      </div>
    </footer>
  );
}

const Footer = () => {
  return (
    <footer className="border-t border-border py-16 px-6 bg-background">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={logoSymbol} alt="GridForge" className="h-8 w-8" />
          <div>
            <p className="font-display font-semibold text-lg text-foreground">GridForge</p>
            <p className="text-muted-foreground text-sm">Infrastructure for the flexible grid</p>
          </div>
        </div>
        <div className="flex flex-col items-center md:items-end gap-2">
          <Link
            to="/demand-flexibility"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Demand Flexibility
          </Link>
          <LegalFooterLinks />
          <p className="text-muted-foreground/60 text-xs">© {new Date().getFullYear()} GridForge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
