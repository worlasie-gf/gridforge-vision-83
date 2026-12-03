import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import PrivateMeta from "@/components/PrivateMeta";
import { CompactLegalFooter } from "@/components/Footer";
import logo from "@/assets/logo.png";

export default function PgeSampleLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="pge-sample min-h-screen bg-background text-foreground flex flex-col">
      <PrivateMeta title={`${title} — GridForge`} />
      <header className="mx-auto max-w-6xl px-6 py-5">
        <Link to="/" aria-label="GridForge home">
          <img src={logo} alt="GridForge Energy" className="h-24 max-w-full w-auto object-contain" />
        </Link>
      </header>
      <main className="mx-auto w-full max-w-xl flex-1 px-6 pb-20 pt-8 sm:pt-14">
        <div className="mb-7 inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs font-medium text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-primary" />
          Sample / not yet live
        </div>
        {children}
      </main>
      <CompactLegalFooter />
    </div>
  );
}