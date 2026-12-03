import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ConsentShell } from "@/components/CookieBanner";
import { canTrack, needsAnswer, readChoice, saveChoices } from "@/lib/consent";
import entryHtml from "../../index.html?raw";

const setGpc = (value: boolean | undefined) => {
  Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value });
};

beforeEach(() => {
  localStorage.clear();
  setGpc(undefined);
  (window as unknown as { consentAskEverywhere?: boolean }).consentAskEverywhere = true;
  (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag = vi.fn();
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  setGpc(undefined);
  vi.restoreAllMocks();
});

describe("cookie consent rules", () => {
  it("defaults click analytics to denied everywhere in the actual page entry script", async () => {
    const script = entryHtml.match(/<script>([\s\S]*?)<\/script>/)?.[1];
    if (!script) throw new Error("Missing consent defaults script");
    const runtime = window as unknown as {
      consentAskEverywhere?: boolean;
      dataLayer: IArguments[];
      gtag?: (...args: unknown[]) => void;
    };
    runtime.consentAskEverywhere = false;
    runtime.dataLayer = [];
    // Run the shipped defaults, rather than relying on the test's global setup.
    new Function("window", "navigator", "localStorage", script)(window, navigator, localStorage);
    expect(runtime.consentAskEverywhere).toBe(true);
    const globalDefault = Array.from(runtime.dataLayer[0] ?? []);
    expect(globalDefault).toEqual([
      "consent", "default", expect.objectContaining({ analytics_storage: "denied" }),
    ]);
    expect(await canTrack("analytics")).toBe(false);
    expect(await needsAnswer(["analytics"])).toBe(true);
  });

  it("holds back analytics until accepted and persists the visitor choice", async () => {
    expect(await canTrack("analytics")).toBe(false);
    expect(await needsAnswer(["analytics"])).toBe(true);

    saveChoices({ analytics: "granted" });
    expect(readChoice("analytics")).toBe("granted");
    expect(await canTrack("analytics")).toBe(true);
    expect(await needsAnswer(["analytics"])).toBe(false);
    expect((window as unknown as { gtag: ReturnType<typeof vi.fn> }).gtag).toHaveBeenCalledWith(
      "consent",
      "update",
      { analytics_storage: "granted" },
    );

    saveChoices({ analytics: "denied" });
    expect(readChoice("analytics")).toBe("denied");
    expect(await canTrack("analytics")).toBe(false);
  });

  it("treats Global Privacy Control as Reject even over a stored acceptance", async () => {
    saveChoices({ analytics: "granted" });
    setGpc(true);
    expect(readChoice("analytics")).toBe("denied");
    expect(await canTrack("analytics")).toBe(false);
    expect(await needsAnswer(["analytics"])).toBe(false);
  });

  it("blocks normal pages with a modal dialog and uses a non-modal panel on /privacy", async () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={["/"]}>
        <ConsentShell>
          <div>Home content</div>
        </ConsentShell>
      </MemoryRouter>,
    );
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    const buttons = screen.getAllByRole("button");
    expect(buttons[0]).toHaveTextContent("Reject all");
    expect(buttons[1]).toHaveTextContent("Accept all");
    unmount();

    render(
      <MemoryRouter initialEntries={["/privacy"]}>
        <ConsentShell>
          <div>Privacy policy content</div>
        </ConsentShell>
      </MemoryRouter>,
    );
    await screen.findByText("Your privacy choices");
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Reject all" }));
    await waitFor(() => expect(screen.queryByText("Your privacy choices")).toBeNull());
    expect(readChoice("analytics")).toBe("denied");
  });
});