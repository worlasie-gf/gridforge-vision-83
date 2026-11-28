import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import PgeSampleCallback from "@/pages/PgeSampleCallback";

const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));

afterEach(() => { cleanup(); vi.clearAllMocks(); window.history.replaceState({}, "", "/"); });

describe("signed-out PG&E sample callback", () => {
  it("sends the code to the server without a login and removes it from the URL", async () => {
    invoke.mockResolvedValue({ data: { ok: true }, error: null });
    window.history.replaceState({}, "", "/pge/oauth/callback?code=private-window-sample&scope=interval");
    render(<MemoryRouter><PgeSampleCallback /></MemoryRouter>);
    await waitFor(() => expect(invoke).toHaveBeenCalledWith("pge-sample-callback", { body: { code: "private-window-sample", scope: "interval" } }));
    expect(invoke).toHaveBeenCalledTimes(1);
    expect(window.location.search).toBe("");
  });
  it("does not save a denied callback", async () => {
    window.history.replaceState({}, "", "/pge/oauth/callback?error=access_denied&code=not-authorized");
    render(<MemoryRouter><PgeSampleCallback /></MemoryRouter>);
    expect(invoke).not.toHaveBeenCalled();
    expect(window.location.search).toBe("");
  });
});