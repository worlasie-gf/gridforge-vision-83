import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import PgeSampleLayout from "@/components/PgeSampleLayout";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export default function PgeSampleCallback() {
  const [status, setStatus] = useState<"processing" | "success" | "error">("processing");
  const [message, setMessage] = useState("");
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const params = new URLSearchParams(window.location.search);
    const response = { code: params.get("code"), scope: params.get("scope") ?? "", error: params.get("error") };
    // Never persist codes in browser storage or retain them in the address bar.
    window.history.replaceState({}, document.title, window.location.pathname);
    if (response.error || !response.code) {
      setStatus("error");
      setMessage(response?.error ? "PG&E authorization was not completed. You can try again." : "The authorization response is incomplete. Please try again.");
      return;
    }
    supabase.functions.invoke("pge-sample-callback", { body: { code: response.code, scope: response.scope } })
      .then(({ data, error }) => {
        if (error || !data?.ok) {
          setStatus("error");
          setMessage("We couldn’t save the authorization. Please try again.");
        } else setStatus("success");
      })
      .catch(() => { setStatus("error"); setMessage("We couldn’t save the authorization. Please try again."); });
  }, []);

  return (
    <PgeSampleLayout title="PG&E authorization response">
      {status === "processing" ? (
        <><Loader2 className="h-9 w-9 animate-spin text-primary motion-reduce:animate-none" /><h1 className="mt-5 text-3xl font-semibold">Saving your authorization…</h1></>
      ) : status === "success" ? (
        <><CheckCircle2 className="h-9 w-9 text-primary" /><h1 className="mt-5 text-3xl font-semibold">Authorization received</h1><p className="mt-4 leading-relaxed text-muted-foreground">Your response has been saved for testing. This connection is not yet live, and importing has not started.</p></>
      ) : (
        <><XCircle className="h-9 w-9 text-muted-foreground" /><h1 className="mt-5 text-3xl font-semibold">Connection not completed</h1><p role="alert" className="mt-4 leading-relaxed text-muted-foreground">{message}</p><Button asChild className="mt-7" size="lg"><Link to="/pge/connect">Try again</Link></Button></>
      )}
    </PgeSampleLayout>
  );
}