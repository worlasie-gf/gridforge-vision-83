import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";

const USED_PURPOSES: Purpose[] = ["analytics"];
const PRIMARY_BTN =
  "h-9 flex-1 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

const ConsentUiContext = createContext<{ openCookieSettings: () => void }>({ openCookieSettings: () => {} });
export const useCookieSettings = () => useContext(ConsentUiContext);

const hasGpc = () =>
  typeof navigator !== "undefined" && (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

export function ConsentShell({ children }: { children: ReactNode }) {
  const [view, setView] = useState<"closed" | "banner" | "settings">("closed");
  const [manual, setManual] = useState(false);
  const [analyticsOn, setAnalyticsOn] = useState(false);
  const gpc = hasGpc();

  const syncState = useCallback(() => {
    setAnalyticsOn(!hasGpc() && readChoice("analytics") === "granted");
    void needsAnswer(USED_PURPOSES).then((needed) => {
      setView((current) => {
        if (needed) return current === "settings" ? "settings" : "banner";
        return manual ? current : "closed";
      });
    });
  }, [manual]);

  useEffect(() => {
    syncState();
    return onConsentChange(syncState);
  }, [syncState]);

  useEffect(() => {
    if (view === "closed" || !manual) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setManual(false);
        setView("closed");
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [manual, view]);

  const openCookieSettings = useCallback(() => {
    setAnalyticsOn(!hasGpc() && readChoice("analytics") === "granted");
    setManual(true);
    setView("settings");
  }, []);

  const chooseAll = (choice: "granted" | "denied") => {
    saveChoices({ analytics: choice });
    setManual(false);
    setView("closed");
  };

  const saveSettings = () => {
    saveChoices({ analytics: analyticsOn && !gpc ? "granted" : "denied" });
    setManual(false);
    setView("closed");
  };

  const content =
    view === "banner" ? (
      <div className="space-y-4">
        <div className="space-y-2">
          <h2 id="cookie-consent-title" className="font-display text-base font-semibold text-foreground">
            Your privacy choices
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
            We count visits without identifying you. If you accept, we also measure clicks. This helps us improve the
            site.{" "}
            <Link to="/privacy" className="font-medium text-primary underline underline-offset-4 hover:opacity-80">
              Read our Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="space-y-2.5">
          <div className="flex gap-2.5">
            <button type="button" onClick={() => chooseAll("denied")} className={PRIMARY_BTN}>
              Reject all
            </button>
            <button type="button" onClick={() => chooseAll("granted")} className={PRIMARY_BTN}>
              Accept all
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              setAnalyticsOn(!gpc && readChoice("analytics") === "granted");
              setView("settings");
            }}
            className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            Cookie settings
          </button>
        </div>
      </div>
    ) : (
      <div className="space-y-5">
        <div className="space-y-1.5">
          <h2 id="cookie-consent-title" className="font-display text-base font-semibold text-foreground">
            Cookie settings
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
            We count visits without identifying you. Choose whether we may also measure clicks to help improve the
            site.{" "}
            <Link to="/privacy" className="font-medium text-primary underline underline-offset-4 hover:opacity-80">
              Privacy Policy
            </Link>
          </p>
        </div>
        {gpc && (
          <p className="rounded-md border border-border bg-muted/50 px-3.5 py-2.5 text-xs leading-relaxed text-foreground">
            Your browser&apos;s Global Privacy Control signal applies. Optional analytics stay off.
          </p>
        )}
        <div className="divide-y divide-border rounded-lg border border-border">
          <div className="flex items-start justify-between gap-4 p-4">
            <div>
              <p className="text-sm font-medium text-foreground">Necessary</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Keeps your visit on a consistent version of the site and supports essential site functions.
              </p>
            </div>
            <span className="shrink-0 text-xs font-medium text-muted-foreground">Always on</span>
          </div>
          <div className="flex items-start justify-between gap-4 p-4">
            <label htmlFor="consent-analytics" className="cursor-pointer">
              <span className="block text-sm font-medium text-foreground">Analytics, provided by Lovable</span>
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                Measures clicks on the site. This helps us improve the site.
              </span>
            </label>
            <Switch
              id="consent-analytics"
              checked={!gpc && analyticsOn}
              disabled={gpc}
              onCheckedChange={setAnalyticsOn}
              aria-label="Analytics, provided by Lovable"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-3">
          {manual ? (
            <button
              type="button"
              onClick={() => {
                setManual(false);
                setView("closed");
              }}
              className="h-9 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground hover:bg-muted/50"
            >
              Cancel
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setView("banner")}
              className="h-9 px-3 text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Back
            </button>
          )}
          <button
            type="button"
            onClick={saveSettings}
            className="h-9 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Save preferences
          </button>
        </div>
      </div>
    );

  return (
    <ConsentUiContext.Provider value={{ openCookieSettings }}>
      {children}
      {view !== "closed" && (
        <aside
          role="region"
          aria-labelledby="cookie-consent-title"
          className="fixed bottom-4 left-4 right-4 sm:left-auto z-50 sm:w-full sm:max-w-md max-h-[calc(100vh-2rem)] overflow-y-auto rounded-2xl border border-border bg-card p-5 shadow-lg"
        >
          {content}
        </aside>
      )}
    </ConsentUiContext.Provider>
  );
}