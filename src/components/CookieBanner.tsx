import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";

const USED_PURPOSES: Purpose[] = ["analytics"];
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])';
const PRIMARY_BTN =
  "h-10 flex-1 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

const ConsentUiContext = createContext<{ openCookieSettings: () => void }>({ openCookieSettings: () => {} });
export const useCookieSettings = () => useContext(ConsentUiContext);

const hasGpc = () =>
  typeof navigator !== "undefined" && (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

export function ConsentShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const isPolicyRoute = pathname === "/privacy" || pathname === "/privacy/";
  const [view, setView] = useState<"closed" | "banner" | "settings">("closed");
  const [manual, setManual] = useState(false);
  const [analyticsOn, setAnalyticsOn] = useState(false);
  const [panelHeight, setPanelHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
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

  const isBlocking = view !== "closed" && (manual || !isPolicyRoute);
  const isBottomPanel = view !== "closed" && !manual && isPolicyRoute;

  useEffect(() => {
    const el = contentRef.current as (HTMLDivElement & { inert: boolean }) | null;
    if (el) el.inert = isBlocking;
    const prevOverflow = document.body.style.overflow;
    if (isBlocking) document.body.style.overflow = "hidden";
    return () => {
      if (el) el.inert = false;
      document.body.style.overflow = prevOverflow;
    };
  }, [isBlocking]);

  useEffect(() => {
    if (!isBlocking) return;
    const container = dialogRef.current;
    container?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (manual) {
          setManual(false);
          setView("closed");
        } else event.preventDefault();
        return;
      }
      if (event.key !== "Tab" || !container) return;
      const nodes = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isBlocking, manual, view]);

  useEffect(() => {
    if (!isBottomPanel || !panelRef.current) {
      setPanelHeight(0);
      return;
    }
    const update = () => setPanelHeight(panelRef.current?.offsetHeight ?? 0);
    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(panelRef.current);
    return () => observer.disconnect();
  }, [isBottomPanel, view]);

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
          <h2 id="cookie-consent-title" className="font-display text-lg font-semibold text-foreground">
            Your privacy choices
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            We count visits without identifying you. If you accept, we also measure clicks. This helps us improve the
            site.{" "}
            <Link to="/privacy" className="font-medium text-primary underline underline-offset-4 hover:opacity-80">
              Read our Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 gap-3">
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
            className="h-10 px-3 text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            Cookie settings
          </button>
        </div>
      </div>
    ) : (
      <div className="space-y-5">
        <div className="space-y-1.5">
          <h2 id="cookie-consent-title" className="font-display text-lg font-semibold text-foreground">
            Cookie settings
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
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
              className="h-10 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground hover:bg-muted/50"
            >
              Cancel
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setView("banner")}
              className="h-10 px-3 text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Back
            </button>
          )}
          <button
            type="button"
            onClick={saveSettings}
            className="h-10 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Save preferences
          </button>
        </div>
      </div>
    );

  return (
    <ConsentUiContext.Provider value={{ openCookieSettings }}>
      <div ref={contentRef} style={panelHeight ? { paddingBottom: `${panelHeight}px` } : undefined}>
        {children}
      </div>
      {isBlocking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4 backdrop-blur-[2px]">
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-consent-title"
            tabIndex={-1}
            className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl outline-none"
          >
            {content}
          </div>
        </div>
      )}
      {isBottomPanel && (
        <div
          ref={panelRef}
          aria-labelledby="cookie-consent-title"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card px-6 py-5 shadow-lg"
        >
          <div className="mx-auto max-w-4xl">{content}</div>
        </div>
      )}
    </ConsentUiContext.Provider>
  );
}