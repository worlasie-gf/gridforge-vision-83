import { useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import Footer from "@/components/Footer";
import logo from "@/assets/logo.png";

const NAV_ITEMS = [
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/security", label: "Security" },
] as const;

interface LegalPageLayoutProps {
  title: string;
  metaTitle: string;
  subtitle: string;
  dateLabel: string;
  dateValue: string;
  children: ReactNode;
}

export default function LegalPageLayout({
  title,
  metaTitle,
  subtitle,
  dateLabel,
  dateValue,
  children,
}: LegalPageLayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const previous = document.title;
    document.title = metaTitle;
    return () => {
      document.title = previous;
    };
  }, [metaTitle]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border/70 bg-background">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link to="/" aria-label="GridForge home">
            <img src={logo} alt="GridForge Energy" className="h-20 w-auto sm:h-24" />
          </Link>
          <nav aria-label="Legal and security" className="flex items-center gap-6 text-sm">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.to || pathname === `${item.to}/`;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={
                    active
                      ? "font-medium text-foreground"
                      : "text-muted-foreground transition-colors hover:text-foreground"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-14 sm:py-20">
        <div className="border-b border-border pb-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">{subtitle}</p>
          <p className="mt-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {dateLabel}: {dateValue}
          </p>
        </div>
        <div className="mt-10 space-y-10 text-sm leading-7 text-foreground/90 sm:text-base sm:leading-7">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}