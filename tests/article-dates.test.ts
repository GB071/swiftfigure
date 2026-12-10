import { describe, expect, it } from "vitest";
import { formatMarkedDate, markDates } from "@/lib/article-dates";

describe("markDates", () => {
  it("marks long and short dates in both orders", () => {
    expect(markDates("From 6 April 2026 to 5 April 2027.")).toBe(
      'From <time datetime="2026-04-06" data-d="long">6 April 2026</time> to <time datetime="2027-04-05" data-d="long">5 April 2027</time>.',
    );
    expect(markDates("Due April 6, 2026 now")).toBe('Due <time datetime="2026-04-06" data-d="long">April 6, 2026</time> now');
    expect(markDates("on 15 Jan 2026")).toBe('on <time datetime="2026-01-15" data-d="short">15 Jan 2026</time>');
    expect(markDates("on 1 Sept 2026")).toBe('on <time datetime="2026-09-01" data-d="short">1 Sept 2026</time>');
    expect(markDates("born 9 May 1990")).toBe('born <time datetime="1990-05-09" data-d="long">9 May 1990</time>');
  });
  it("leaves markup, impossible dates, partial dates and existing <time> alone", () => {
    expect(markDates('<a href="/x" title="6 April 2026">link</a>')).toBe('<a href="/x" title="6 April 2026">link</a>');
    expect(markDates("31 June 2026 and 30 February 2027")).toBe("31 June 2026 and 30 February 2027");
    expect(markDates("from April 2026, on 6 April, in 2026")).toBe("from April 2026, on 6 April, in 2026");
    expect(markDates('<time datetime="2026-04-06">6 April 2026</time>')).toBe('<time datetime="2026-04-06">6 April 2026</time>');
    expect(markDates("16 Aprils 2026 and 106 April 2026")).toBe("16 Aprils 2026 and 106 April 2026");
  });
  it("marks inside formatting tags", () => {
    expect(markDates("<strong>6 April 2026</strong>")).toBe('<strong><time datetime="2026-04-06" data-d="long">6 April 2026</time></strong>');
  });
});

describe("formatMarkedDate", () => {
  it("writes the date as each locale does", () => {
    expect(formatMarkedDate("2026-04-06", "long", "en-US")).toBe("April 6, 2026");
    expect(formatMarkedDate("2026-04-06", "long", "en-GB")).toBe("6 April 2026");
    expect(formatMarkedDate("2026-04-06", "long", "de-DE")).toBe("6. April 2026");
    expect(formatMarkedDate("2026-01-15", "short", "en-US")).toBe("Jan 15, 2026");
    expect(formatMarkedDate("2026-01-15", "nope", "en-US")).toBeNull();
  });
});
