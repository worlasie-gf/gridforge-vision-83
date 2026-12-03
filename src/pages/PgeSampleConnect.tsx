import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import PgeSampleLayout from "@/components/PgeSampleLayout";
import { useAuth } from "@/lib/auth-context";
import { pgeSampleLinks, sampleDestination, savePgeEntry } from "@/lib/pge-sample";

export default function PgeSampleConnect() {
  const { user, loading } = useAuth();
  const { search } = useLocation();
  const [message, setMessage] = useState("");
  useEffect(() => { savePgeEntry(search); }, [search]);
  const continueToPge = () => {
    const destination = sampleDestination(pgeSampleLinks.connect);
    if (destination) window.location.assign(destination);
    else setMessage("PG&E authorization is not live yet. Please check back soon.");
  };
  return (
    <PgeSampleLayout title="Connect your PG&E account">
      <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">Connect your PG&amp;E account to GridForge</h1>
      <p className="mt-5 leading-relaxed text-muted-foreground">
        GridForge reads your meter’s interval usage to check it against your flexible-connection limit.
        Read-only; you can revoke access anytime in your PG&amp;E account.
      </p>
      <div className="my-7 flex items-start gap-3 border-y border-border py-5 text-sm text-muted-foreground">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <p>Your PG&amp;E password stays with PG&amp;E. No customer or utility data is displayed here.</p>
      </div>
      <div className="mb-6 rounded-lg border border-border bg-card p-4 text-sm leading-relaxed text-muted-foreground">
        We&apos;ll collect your PG&amp;E interval usage, billing/rate data, account numbers and service address to check
        your site against its connection limit and keep a compliance record. We don&apos;t sell your data.{" "}
        <Link to="/privacy" className="font-medium text-foreground underline underline-offset-4 hover:text-primary">
          Privacy Policy
        </Link>
        .
      </div>
      {!loading && !user ? (
        <Button asChild className="w-full sm:w-auto" size="lg">
          <Link to={`/login?next=${encodeURIComponent("/pge/connect")}`}>Sign in to continue</Link>
        </Button>
      ) : (
        <Button onClick={continueToPge} disabled={loading} size="lg" className="w-full sm:w-auto">
          Continue to PG&amp;E <ArrowUpRight />
        </Button>
      )}
      <p className="mt-6 text-sm text-muted-foreground">
        Read our{" "}
        <Link to="/privacy" className="text-foreground underline underline-offset-4 hover:text-primary">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link to="/security" className="text-foreground underline underline-offset-4 hover:text-primary">
          Security practices
        </Link>
        .
      </p>
      {message && <p role="status" className="mt-4 text-sm text-muted-foreground">{message}</p>}
    </PgeSampleLayout>
  );
}