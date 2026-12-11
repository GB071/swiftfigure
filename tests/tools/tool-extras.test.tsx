// Report a mistake and Cite this page (2026-12-11).
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ToolExtras, citations, helpfulText } from "@/components/tool-extras";
import { SITE } from "@/site/config";

afterEach(() => {
  vi.restoreAllMocks();
  delete (window as { turnstile?: unknown }).turnstile;
  window.history.replaceState({}, "", "/");
});

describe("cite this page", () => {
  it("APA, MLA and Chicago references and an HTML link, with the access date", () => {
    const c = citations("Loan Calculator", "https://swiftfigure.com/financial/loan-calculator", new Date(2026, 11, 11));
    expect(c.map((x) => x.text)).toEqual([
      "SwiftFigure. (n.d.). Loan Calculator. Retrieved December 11, 2026, from https://swiftfigure.com/financial/loan-calculator",
      '"Loan Calculator." SwiftFigure, swiftfigure.com/financial/loan-calculator. Accessed 11 Dec. 2026.',
      '"Loan Calculator." SwiftFigure. Accessed December 11, 2026. https://swiftfigure.com/financial/loan-calculator.',
      '<a href="https://swiftfigure.com/financial/loan-calculator">Loan Calculator</a> by SwiftFigure',
    ]);
    expect(citations("X", "https://swiftfigure.com/x", new Date(2026, 8, 3))[1].text).toContain("3 Sept. 2026");
  });

  it("opens in the page and closes with the X", () => {
    render(<ToolExtras name="Loan Calculator" path="/financial/loan-calculator" />);
    fireEvent.click(document.getElementById("cite-open")!);
    expect(screen.getByRole("dialog", { name: "Cite this page" })).toBeTruthy();
    expect(document.getElementById("cite-apa")!.textContent).toContain(SITE.url + "/financial/loan-calculator");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("report a mistake", () => {
  it("sends the message, optional email and the page with its inputs; then thanks and closes", async () => {
    if (!SITE.turnstileSiteKey) return; // the panel falls back to the email app without a key
    window.turnstile = {
      render: (_el, o) => {
        o.callback("test-token");
        return "w1";
      },
      reset: () => {},
      remove: () => {},
    };
    window.history.replaceState({}, "", "/financial/loan-calculator?amount=25000");
    const fetchMock = vi.spyOn(window, "fetch").mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    render(<ToolExtras name="Loan Calculator" path="/financial/loan-calculator" />);
    fireEvent.click(document.getElementById("report-open")!);
    expect(screen.getByRole("dialog", { name: "Report a mistake" })).toBeTruthy();
    fireEvent.change(document.getElementById("report-msg")!, { target: { value: "Payment looks too high." } });
    fireEvent.change(document.getElementById("report-email")!, { target: { value: "ada@example.com" } });
    await waitFor(() => expect(screen.getByRole("button", { name: "Send report" })).toBeTruthy());
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Send report" }));
    });
    await waitFor(() => expect(document.getElementById("report-sent")).not.toBeNull());
    const body = JSON.parse((fetchMock.mock.calls[0][1] as RequestInit).body as string);
    expect(body).toMatchObject({ topic: "Mistake report", email: "ada@example.com", message: "Payment looks too high.", token: "test-token", website: "" });
    // The page path plus whatever inputs the calculator put in the address.
    expect(body.page.startsWith("/financial/loan-calculator")).toBe(true);
    expect(document.getElementById("report-sent")!.textContent).toContain("ada@example.com");
    fireEvent.click(screen.getAllByRole("button", { name: "Close" }).find((b) => b.textContent === "Close")!);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("shows the server's reason in the panel when sending fails", async () => {
    if (!SITE.turnstileSiteKey) return;
    window.turnstile = { render: (_el, o) => (o.callback("t"), "w1"), reset: () => {}, remove: () => {} };
    vi.spyOn(window, "fetch").mockResolvedValue(new Response(JSON.stringify({ ok: false, error: "Please write a message." }), { status: 400 }));
    render(<ToolExtras name="Loan Calculator" path="/financial/loan-calculator" />);
    fireEvent.click(document.getElementById("report-open")!);
    fireEvent.change(document.getElementById("report-msg")!, { target: { value: "x" } });
    await act(async () => {}); // let the check widget render and pass
    await act(async () => {
      fireEvent.submit(document.getElementById("report-msg")!.closest("form")!);
    });
    await waitFor(() => expect(document.getElementById("report-error")?.textContent).toContain("Please write a message."));
    expect(screen.getByRole("dialog", { name: "Report a mistake" })).toBeTruthy();
  });
});

// Helpful votes (2026-12-11). The server side is tests/verify/votes-worker.test.ts.
describe("helpful votes", () => {
  const json = (body: object, status = 200) => new Response(JSON.stringify(body), { status });
  const loan = () => render(<ToolExtras id="financial/loan-calculator" name="Loan Calculator" path="/financial/loan-calculator" />);
  // A fake server that keeps one visitor's vote, like worker/votes.ts.
  function server(start = 0) {
    let helpful = start;
    let mine = "none";
    return vi.spyOn(window, "fetch").mockImplementation(async (url, init) => {
      if (String(url).startsWith("/api/votes")) return json({ ok: true, helpful });
      const { vote } = JSON.parse((init as RequestInit).body as string);
      helpful += (vote === "up" ? 1 : 0) - (mine === "up" ? 1 : 0);
      mine = vote;
      return json({ ok: true, helpful });
    });
  }
  const click = async (id: string) => {
    await act(async () => {
      fireEvent.click(document.getElementById(id)!);
    });
  };
  afterEach(() => localStorage.removeItem("sf_votes"));

  it("shows the helpful count from the first vote", async () => {
    server(1);
    loan();
    await waitFor(() => expect(document.getElementById("vote-count")?.textContent).toBe("1 person found this helpful"));
    expect(helpfulText(1234)).toBe("1,234 people found this helpful");
  });

  it("highlights the vote, lets it switch, and takes it back on a second tap", async () => {
    const fetchMock = server();
    loan();
    await click("vote-up");
    await waitFor(() => expect(document.getElementById("vote-up")!.getAttribute("aria-pressed")).toBe("true"));
    expect(document.getElementById("vote-count")!.textContent).toBe("1 person found this helpful");
    expect(JSON.parse(localStorage.getItem("sf_votes")!)).toEqual({ "financial/loan-calculator": "up" });
    expect(document.querySelector(".vote-q")!.textContent).toBe("Thanks!");

    await click("vote-down");
    await waitFor(() => expect(document.getElementById("vote-down")!.getAttribute("aria-pressed")).toBe("true"));
    expect(document.getElementById("vote-up")!.getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByRole("button", { name: "Tell us what to fix" })).toBeTruthy();

    await click("vote-down");
    await waitFor(() => expect(document.getElementById("vote-down")!.getAttribute("aria-pressed")).toBe("false"));
    expect(localStorage.getItem("sf_votes")).toBeNull();
    expect(document.querySelector(".vote-q")!.textContent).toBe("Helpful?");
    const sent = fetchMock.mock.calls.filter(([u]) => u === "/api/vote").map(([, i]) => JSON.parse((i as RequestInit).body as string).vote);
    expect(sent).toEqual(["up", "down", "none"]);
  });

  it("a thumbs down offers the feedback panel", async () => {
    server();
    loan();
    await click("vote-down");
    await waitFor(() => expect(screen.getByRole("button", { name: "Tell us what to fix" })).toBeTruthy());
    fireEvent.click(screen.getByRole("button", { name: "Tell us what to fix" }));
    expect(screen.getByRole("dialog", { name: "What could be better?" })).toBeTruthy();
  });

  it("says so when a vote cannot be saved, and keeps the old state", async () => {
    vi.spyOn(window, "fetch").mockImplementation(async (url) => (String(url).startsWith("/api/votes") ? json({ ok: true, helpful: 0 }) : json({ ok: false }, 503)));
    loan();
    await click("vote-up");
    await waitFor(() => expect(document.querySelector(".vote")!.textContent).toContain("Could not save your vote"));
    expect(document.getElementById("vote-up")!.getAttribute("aria-pressed")).toBe("false");
    expect(localStorage.getItem("sf_votes")).toBeNull();
  });

  it("remembers an earlier vote", async () => {
    localStorage.setItem("sf_votes", JSON.stringify({ "financial/loan-calculator": "up" }));
    server(5);
    loan();
    await waitFor(() => expect(document.getElementById("vote-up")!.getAttribute("aria-pressed")).toBe("true"));
    await waitFor(() => expect(document.getElementById("vote-count")!.textContent).toBe("5 people found this helpful"));
  });
});

describe("helpful votes: voter code and network limit", () => {
  afterEach(() => {
    localStorage.removeItem("sf_votes");
    localStorage.removeItem("sf_voter");
  });
  const json = (body: object) => new Response(JSON.stringify(body), { status: 200 });

  it("sends the same random voter code with every vote from this browser", async () => {
    const fetchMock = vi.spyOn(window, "fetch").mockImplementation(async (url) => json(String(url).startsWith("/api/votes") ? { ok: true, helpful: 0 } : { ok: true, helpful: 1, counted: true }));
    render(<ToolExtras id="financial/loan-calculator" name="Loan Calculator" path="/financial/loan-calculator" />);
    await act(async () => fireEvent.click(document.getElementById("vote-up")!));
    await act(async () => fireEvent.click(document.getElementById("vote-up")!));
    const voters = fetchMock.mock.calls.filter(([u]) => u === "/api/vote").map(([, i]) => JSON.parse((i as RequestInit).body as string).voter);
    expect(voters).toHaveLength(2);
    expect(voters[0]).toMatch(/^[0-9a-f]{32}$/);
    expect(voters[1]).toBe(voters[0]);
    expect(localStorage.getItem("sf_voter")).toBe(voters[0]);
  });

  it("explains when the network has used its votes for today", async () => {
    vi.spyOn(window, "fetch").mockImplementation(async (url) => json(String(url).startsWith("/api/votes") ? { ok: true, helpful: 10 } : { ok: true, helpful: 10, counted: false }));
    render(<ToolExtras id="financial/loan-calculator" name="Loan Calculator" path="/financial/loan-calculator" />);
    await act(async () => fireEvent.click(document.getElementById("vote-up")!));
    await waitFor(() => expect(document.querySelector(".vote")!.textContent).toContain("Too many votes from your network today"));
    expect(document.getElementById("vote-up")!.getAttribute("aria-pressed")).toBe("false");
    expect(localStorage.getItem("sf_votes")).toBeNull();
  });
});
