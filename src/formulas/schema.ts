// JSON-LD (schema.org) generator. Each type is described by a list of form
// fields; `buildSchema` turns the filled-in form into a JSON-LD object,
// leaving out every empty field, and wraps it in a script block that is safe
// to paste into HTML.

export type SchemaType = "Article" | "FAQPage" | "HowTo" | "Product" | "LocalBusiness" | "Organization" | "BreadcrumbList" | "Event" | "Person";

export const SCHEMA_TYPES: { value: SchemaType; label: string }[] = [
  { value: "Article", label: "Article / blog post" },
  { value: "FAQPage", label: "FAQ page" },
  { value: "HowTo", label: "How-to" },
  { value: "Product", label: "Product" },
  { value: "LocalBusiness", label: "Local business" },
  { value: "Organization", label: "Organization" },
  { value: "BreadcrumbList", label: "Breadcrumbs" },
  { value: "Event", label: "Event" },
  { value: "Person", label: "Person" },
];

export type FieldKind = "text" | "textarea" | "url" | "urls" | "date" | "datetime" | "number" | "select" | "lines";

export type FieldDef = {
  key: string;
  label: string;
  kind: FieldKind;
  options?: { value: string; label: string }[];
  placeholder?: string;
  hint?: string;
  required?: boolean;
};

/** Repeatable pairs: FAQ question/answer, how-to step, breadcrumb item. */
export type ListDef = { label: string; item: string; a: { label: string; kind: "text" | "textarea" }; b: { label: string; kind: "text" | "textarea" | "url" }; bOptional?: boolean };

export type Pair = { a: string; b: string };

export type SchemaForm = { fields: Record<string, string>; items: Pair[] };

const opts = (...v: string[]) => v.map((x) => ({ value: x, label: x.replace(/([a-z])([A-Z])/g, "$1 $2") }));

export const CURRENCIES = opts("USD", "GBP", "EUR", "CAD", "AUD", "CHF", "SEK", "NOK", "DKK", "PLN", "JPY");

export const AVAILABILITY = opts("InStock", "OutOfStock", "PreOrder", "BackOrder", "LimitedAvailability", "OnlineOnly", "InStoreOnly", "SoldOut", "Discontinued");

const ADDRESS: FieldDef[] = [
  { key: "street", label: "Street address", kind: "text", placeholder: "123 Main Street" },
  { key: "locality", label: "City", kind: "text", placeholder: "Springfield" },
  { key: "region", label: "State / region", kind: "text", placeholder: "IL" },
  { key: "postalCode", label: "Postal code", kind: "text", placeholder: "62701" },
  { key: "country", label: "Country", kind: "text", placeholder: "US", hint: "Two-letter code, e.g. US, GB, DE" },
];

export const FIELDS: Record<SchemaType, FieldDef[]> = {
  Article: [
    { key: "subtype", label: "Article type", kind: "select", options: opts("Article", "BlogPosting", "NewsArticle") },
    { key: "headline", label: "Headline", kind: "text", required: true },
    { key: "description", label: "Description", kind: "textarea" },
    { key: "image", label: "Image URLs", kind: "urls", hint: "One per line" },
    { key: "authorName", label: "Author name", kind: "text" },
    { key: "authorType", label: "Author is a", kind: "select", options: opts("Person", "Organization") },
    { key: "authorUrl", label: "Author URL", kind: "url" },
    { key: "publisherName", label: "Publisher name", kind: "text" },
    { key: "publisherLogo", label: "Publisher logo URL", kind: "url" },
    { key: "datePublished", label: "Date published", kind: "date" },
    { key: "dateModified", label: "Date modified", kind: "date" },
    { key: "url", label: "Article URL", kind: "url" },
  ],
  FAQPage: [],
  HowTo: [
    { key: "name", label: "Title", kind: "text", required: true },
    { key: "description", label: "Description", kind: "textarea" },
    { key: "image", label: "Image URL", kind: "url" },
    { key: "totalTime", label: "Total time (minutes)", kind: "number" },
    { key: "supply", label: "Supplies", kind: "lines", hint: "One per line" },
    { key: "tool", label: "Tools", kind: "lines", hint: "One per line" },
  ],
  Product: [
    { key: "name", label: "Product name", kind: "text", required: true },
    { key: "description", label: "Description", kind: "textarea" },
    { key: "image", label: "Image URLs", kind: "urls", hint: "One per line" },
    { key: "brand", label: "Brand", kind: "text" },
    { key: "sku", label: "SKU", kind: "text" },
    { key: "price", label: "Price", kind: "number", placeholder: "19.99" },
    { key: "currency", label: "Currency", kind: "select", options: CURRENCIES },
    { key: "availability", label: "Availability", kind: "select", options: AVAILABILITY },
    { key: "condition", label: "Condition", kind: "select", options: [{ value: "", label: "Not stated" }, ...opts("NewCondition", "UsedCondition", "RefurbishedCondition", "DamagedCondition")] },
    { key: "offerUrl", label: "Product page URL", kind: "url" },
    { key: "priceValidUntil", label: "Price valid until", kind: "date" },
    { key: "ratingValue", label: "Average rating (1-5)", kind: "number" },
    { key: "reviewCount", label: "Number of reviews", kind: "number" },
  ],
  LocalBusiness: [
    { key: "subtype", label: "Business type", kind: "select", options: opts("LocalBusiness", "Restaurant", "CafeOrCoffeeShop", "Store", "ProfessionalService", "Dentist", "AutoRepair", "HealthClub", "HairSalon", "LegalService", "RealEstateAgent", "Plumber", "Electrician") },
    { key: "name", label: "Business name", kind: "text", required: true },
    { key: "description", label: "Description", kind: "textarea" },
    { key: "url", label: "Website", kind: "url" },
    { key: "telephone", label: "Phone", kind: "text", placeholder: "+1-555-0100" },
    { key: "image", label: "Image URL", kind: "url" },
    { key: "priceRange", label: "Price range", kind: "text", placeholder: "$$" },
    ...ADDRESS,
    { key: "latitude", label: "Latitude", kind: "number" },
    { key: "longitude", label: "Longitude", kind: "number" },
    { key: "hours", label: "Opening hours", kind: "lines", placeholder: "Mo-Fr 09:00-17:00\nSa 10:00-14:00", hint: "One line per set of days: Mo-Fr 09:00-17:00 or Sa,Su 10:00-16:00" },
  ],
  Organization: [
    { key: "name", label: "Organization name", kind: "text", required: true },
    { key: "url", label: "Website", kind: "url" },
    { key: "logo", label: "Logo URL", kind: "url" },
    { key: "description", label: "Description", kind: "textarea" },
    { key: "email", label: "Email", kind: "text" },
    { key: "telephone", label: "Phone", kind: "text" },
    { key: "sameAs", label: "Social profile URLs", kind: "urls", hint: "One per line" },
  ],
  BreadcrumbList: [],
  Event: [
    { key: "name", label: "Event name", kind: "text", required: true },
    { key: "description", label: "Description", kind: "textarea" },
    { key: "startDate", label: "Start", kind: "datetime", required: true },
    { key: "endDate", label: "End", kind: "datetime" },
    { key: "status", label: "Status", kind: "select", options: opts("EventScheduled", "EventCancelled", "EventPostponed", "EventRescheduled", "EventMovedOnline") },
    { key: "mode", label: "Attendance", kind: "select", options: [ { value: "OfflineEventAttendanceMode", label: "In person" }, { value: "OnlineEventAttendanceMode", label: "Online" }, { value: "MixedEventAttendanceMode", label: "Mixed" } ] },
    { key: "venue", label: "Venue name", kind: "text" },
    ...ADDRESS,
    { key: "onlineUrl", label: "Online event URL", kind: "url" },
    { key: "image", label: "Image URL", kind: "url" },
    { key: "organizer", label: "Organizer name", kind: "text" },
    { key: "organizerUrl", label: "Organizer URL", kind: "url" },
    { key: "price", label: "Ticket price", kind: "number" },
    { key: "currency", label: "Currency", kind: "select", options: CURRENCIES },
    { key: "availability", label: "Ticket availability", kind: "select", options: AVAILABILITY },
    { key: "ticketUrl", label: "Ticket URL", kind: "url" },
  ],
  Person: [
    { key: "name", label: "Name", kind: "text", required: true },
    { key: "jobTitle", label: "Job title", kind: "text" },
    { key: "worksFor", label: "Works for (organization)", kind: "text" },
    { key: "url", label: "Website", kind: "url" },
    { key: "image", label: "Photo URL", kind: "url" },
    { key: "email", label: "Email", kind: "text" },
    { key: "description", label: "Short bio", kind: "textarea" },
    { key: "sameAs", label: "Social profile URLs", kind: "urls", hint: "One per line" },
  ],
};

export const LISTS: Partial<Record<SchemaType, ListDef>> = {
  FAQPage: { label: "Questions", item: "Question", a: { label: "Question", kind: "text" }, b: { label: "Answer", kind: "textarea" } },
  HowTo: { label: "Steps", item: "Step", a: { label: "Step name", kind: "text" }, b: { label: "Instructions", kind: "textarea" } },
  BreadcrumbList: { label: "Breadcrumb trail", item: "Level", a: { label: "Name", kind: "text" }, b: { label: "URL", kind: "url" }, bOptional: true },
};

/** A form with each select at its first option and everything else empty. */
export function emptyForm(type: SchemaType): SchemaForm {
  const fields: Record<string, string> = {};
  for (const f of FIELDS[type]) fields[f.key] = f.kind === "select" && f.options ? f.options[0].value : "";
  return { fields, items: LISTS[type] ? [{ a: "", b: "" }] : [] };
}

/* --------------------------------------------------------------- Helpers */

export function absoluteUrl(u: string): boolean {
  if (/\s/.test(u)) return false;
  try {
    const x = new URL(u);
    return (x.protocol === "http:" || x.protocol === "https:") && !!x.hostname;
  } catch {
    return false;
  }
}

const splitLines = (s: string) =>
  (s || "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

type Json = string | number | boolean | null | Json[] | { [k: string]: Json | undefined };
type Obj = { [k: string]: Json | undefined };

/** Drop undefined, empty strings, empty arrays and objects left with only "@type". */
export function prune(v: Json | undefined): Json | undefined {
  if (v === undefined || v === null) return undefined;
  if (typeof v === "string") return v.trim() ? v.trim() : undefined;
  if (Array.isArray(v)) {
    const a = v.map(prune).filter((x): x is Json => x !== undefined);
    return a.length ? a : undefined;
  }
  if (typeof v === "object") {
    const o: Obj = {};
    for (const [k, x] of Object.entries(v)) {
      const p = prune(x);
      if (p !== undefined) o[k] = p;
    }
    const keys = Object.keys(o).filter((k) => k !== "@type" && k !== "@context");
    return keys.length ? o : undefined;
  }
  return v;
}

const DAYS: Record<string, string> = { mo: "Monday", tu: "Tuesday", we: "Wednesday", th: "Thursday", fr: "Friday", sa: "Saturday", su: "Sunday" };
const ORDER = ["mo", "tu", "we", "th", "fr", "sa", "su"];

/** "Mo-Fr 09:00-17:00" or "Sa,Su 10:00-16:00" as an OpeningHoursSpecification, or null. */
export function parseHours(line: string): Obj | null {
  const m = /^([A-Za-z,\s-]+?)\s+(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})$/.exec(line.trim());
  if (!m) return null;
  const days: string[] = [];
  for (const part of m[1].split(",")) {
    const r = part.trim().toLowerCase().split(/\s*-\s*/);
    if (r.length > 2 || r.some((d) => !(d in DAYS))) return null;
    const a = ORDER.indexOf(r[0]),
      b = ORDER.indexOf(r[r.length - 1]);
    if (b < a) return null;
    for (let k = a; k <= b; k++) if (!days.includes(DAYS[ORDER[k]])) days.push(DAYS[ORDER[k]]);
  }
  const hh = [+m[2], +m[4]],
    mm = [+m[3], +m[5]];
  // 24:00 (midnight at the end of the day) is allowed; 24:30 is not a time.
  if (hh.some((h, i) => h > 24 || (h === 24 && mm[i] > 0)) || mm.some((x) => x > 59)) return null;
  const t = (h: number, x: number) => String(h).padStart(2, "0") + ":" + String(x).padStart(2, "0");
  return { "@type": "OpeningHoursSpecification", dayOfWeek: days.length === 1 ? days[0] : days, opens: t(hh[0], mm[0]), closes: t(hh[1], mm[1]) };
}

/** Datetime-local "2026-12-05T19:30" gains seconds; a date stays as is. */
const isoDateTime = (s: string) => (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s) ? s + ":00" : s);

const one = (a: string[]) => (a.length === 1 ? a[0] : a);

/** JSON for a <script> element: "</" and "<!--" cannot end or confuse the block. */
export function scriptSafe(json: string): string {
  return json.replace(/<\//g, "<\\/").replace(/<!--/g, "\\u003c!--");
}

export type SchemaResult = { data: Obj | null; json: string; script: string; errors: string[]; warnings: string[] };

/* ----------------------------------------------------------------- Build */

export function buildSchema(type: SchemaType, form: SchemaForm): SchemaResult {
  const f = (k: string) => (form.fields[k] ?? "").trim();
  const errors: string[] = [];
  const warnings: string[] = [];

  // Field-level checks from the definitions.
  for (const def of FIELDS[type]) {
    const v = f(def.key);
    if (!v) {
      if (def.required) warnings.push(`${def.label} is required for ${type}.`);
      continue;
    }
    if (def.kind === "url" && !absoluteUrl(v)) errors.push(`${def.label}: "${v}" is not a full URL (start with https://).`);
    if (def.kind === "urls") for (const u of splitLines(v)) if (!absoluteUrl(u)) errors.push(`${def.label}: "${u}" is not a full URL (start with https://).`);
    if (def.kind === "number" && !/^-?\d+(\.\d+)?$/.test(v)) errors.push(`${def.label}: "${v}" is not a number.`);
  }
  const urls = (k: string) => splitLines(f(k)).filter(absoluteUrl);
  const url = (k: string) => (absoluteUrl(f(k)) ? f(k) : "");
  const numStr = (k: string) => (/^-?\d+(\.\d+)?$/.test(f(k)) ? f(k) : "");
  const address = (): Obj => ({ "@type": "PostalAddress", streetAddress: f("street"), addressLocality: f("locality"), addressRegion: f("region"), postalCode: f("postalCode"), addressCountry: f("country") });
  const items = form.items.map((p) => ({ a: p.a.trim(), b: p.b.trim() }));

  let data: Obj;
  switch (type) {
    case "Article":
      data = {
        "@type": f("subtype") || "Article",
        headline: f("headline"),
        description: f("description"),
        image: one(urls("image")),
        author: f("authorName") ? { "@type": f("authorType") || "Person", name: f("authorName"), url: url("authorUrl") } : undefined,
        publisher: f("publisherName") ? { "@type": "Organization", name: f("publisherName"), logo: url("publisherLogo") ? { "@type": "ImageObject", url: url("publisherLogo") } : undefined } : undefined,
        datePublished: f("datePublished"),
        dateModified: f("dateModified"),
        mainEntityOfPage: url("url") ? { "@type": "WebPage", "@id": url("url") } : undefined,
      };
      if (f("headline").length > 110) warnings.push("Headlines over 110 characters may be cut short in search features.");
      if (!f("authorName")) warnings.push("Add an author name; it is one of the most useful Article properties.");
      if (f("datePublished") && f("dateModified") && f("dateModified") < f("datePublished")) warnings.push("Date modified is earlier than date published.");
      break;
    case "FAQPage": {
      const qa = items.filter((p) => p.a && p.b);
      items.forEach((p, i) => {
        if ((p.a && !p.b) || (!p.a && p.b)) warnings.push(`Question ${i + 1} needs both a question and an answer; it is left out.`);
      });
      if (!qa.length) warnings.push("Add at least one question with its answer.");
      data = { "@type": "FAQPage", mainEntity: qa.map((p) => ({ "@type": "Question", name: p.a, acceptedAnswer: { "@type": "Answer", text: p.b } })) };
      break;
    }
    case "HowTo": {
      const steps = items.filter((p) => p.a || p.b);
      if (!steps.length) warnings.push("Add at least one step.");
      const mins = numStr("totalTime");
      data = {
        "@type": "HowTo",
        name: f("name"),
        description: f("description"),
        image: url("image"),
        totalTime: mins && +mins > 0 ? "PT" + Math.round(+mins) + "M" : undefined,
        supply: splitLines(f("supply")).map((s) => ({ "@type": "HowToSupply", name: s })),
        tool: splitLines(f("tool")).map((s) => ({ "@type": "HowToTool", name: s })),
        step: steps.map((p, i) => ({ "@type": "HowToStep", position: i + 1, name: p.a, text: p.b || p.a })),
      };
      break;
    }
    case "Product": {
      const price = numStr("price");
      if (!price) warnings.push("Add a price so the offer is complete.");
      const rating = numStr("ratingValue"),
        count = numStr("reviewCount");
      if ((rating && !count) || (!rating && count)) warnings.push("A rating needs both an average and a review count; it is left out.");
      if (rating && (+rating < 1 || +rating > 5)) warnings.push("The average rating is outside the usual 1-5 scale.");
      data = {
        "@type": "Product",
        name: f("name"),
        description: f("description"),
        image: one(urls("image")),
        brand: f("brand") ? { "@type": "Brand", name: f("brand") } : undefined,
        sku: f("sku"),
        offers: price
          ? {
              "@type": "Offer",
              price,
              priceCurrency: f("currency"),
              availability: "https://schema.org/" + (f("availability") || "InStock"),
              itemCondition: f("condition") ? "https://schema.org/" + f("condition") : undefined,
              url: url("offerUrl"),
              priceValidUntil: f("priceValidUntil"),
            }
          : undefined,
        aggregateRating: rating && count ? { "@type": "AggregateRating", ratingValue: rating, reviewCount: count } : undefined,
      };
      break;
    }
    case "LocalBusiness": {
      const hours: Obj[] = [];
      for (const line of splitLines(f("hours"))) {
        const h = parseHours(line);
        if (h) hours.push(h);
        else errors.push(`Opening hours: "${line}" is not in the form Mo-Fr 09:00-17:00.`);
      }
      const lat = numStr("latitude"),
        lng = numStr("longitude");
      if ((lat && !lng) || (!lat && lng)) warnings.push("Coordinates need both latitude and longitude; they are left out.");
      if (!f("street") && !f("locality")) warnings.push("Add an address; it is the core of a local business listing.");
      data = {
        "@type": f("subtype") || "LocalBusiness",
        name: f("name"),
        description: f("description"),
        url: url("url"),
        telephone: f("telephone"),
        image: url("image"),
        priceRange: f("priceRange"),
        address: address(),
        geo: lat && lng ? { "@type": "GeoCoordinates", latitude: +lat, longitude: +lng } : undefined,
        openingHoursSpecification: hours,
      };
      break;
    }
    case "Organization":
      data = { "@type": "Organization", name: f("name"), url: url("url"), logo: url("logo"), description: f("description"), email: f("email"), telephone: f("telephone"), sameAs: urls("sameAs") };
      break;
    case "BreadcrumbList": {
      const crumbs = items.filter((p) => p.a || p.b);
      crumbs.forEach((p, i) => {
        if (!p.a) warnings.push(`Level ${i + 1} needs a name.`);
        if (p.b && !absoluteUrl(p.b)) errors.push(`Level ${i + 1}: "${p.b}" is not a full URL (start with https://).`);
        if (!p.b && i < crumbs.length - 1) warnings.push(`Level ${i + 1} needs a URL (only the last level, the current page, may leave it out).`);
      });
      if (crumbs.length < 2) warnings.push("A breadcrumb trail usually has at least two levels.");
      data = {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.a, item: absoluteUrl(p.b) ? p.b : undefined })),
      };
      break;
    }
    case "Event": {
      const modeV = f("mode") || "OfflineEventAttendanceMode";
      const place = { "@type": "Place", name: f("venue"), address: address() };
      const virtual = { "@type": "VirtualLocation", url: url("onlineUrl") };
      const location = modeV === "OnlineEventAttendanceMode" ? virtual : modeV === "MixedEventAttendanceMode" ? [place, virtual] : place;
      if (modeV !== "OnlineEventAttendanceMode" && !f("venue") && !f("locality")) warnings.push("Add a venue or address for an in-person event.");
      if (modeV !== "OfflineEventAttendanceMode" && !url("onlineUrl")) warnings.push("Add the online event URL.");
      if (f("startDate") && f("endDate") && f("endDate") < f("startDate")) warnings.push("The end is before the start.");
      const price = numStr("price");
      data = {
        "@type": "Event",
        name: f("name"),
        description: f("description"),
        startDate: isoDateTime(f("startDate")),
        endDate: isoDateTime(f("endDate")),
        eventStatus: "https://schema.org/" + (f("status") || "EventScheduled"),
        eventAttendanceMode: "https://schema.org/" + modeV,
        location,
        image: url("image"),
        organizer: f("organizer") ? { "@type": "Organization", name: f("organizer"), url: url("organizerUrl") } : undefined,
        offers:
          price || url("ticketUrl")
            ? { "@type": "Offer", price, priceCurrency: price ? f("currency") : undefined, availability: "https://schema.org/" + (f("availability") || "InStock"), url: url("ticketUrl") }
            : undefined,
      };
      break;
    }
    case "Person":
      data = {
        "@type": "Person",
        name: f("name"),
        jobTitle: f("jobTitle"),
        worksFor: f("worksFor") ? { "@type": "Organization", name: f("worksFor") } : undefined,
        url: url("url"),
        image: url("image"),
        email: f("email"),
        description: f("description"),
        sameAs: urls("sameAs"),
      };
      break;
  }

  const pruned = prune(data) as Obj | undefined;
  if (!pruned) return { data: null, json: "", script: "", errors, warnings };
  const full: Obj = { "@context": "https://schema.org", ...pruned };
  const json = JSON.stringify(full, null, 2);
  return { data: full, json, script: '<script type="application/ld+json">\n' + scriptSafe(json) + "\n</script>", errors, warnings: [...new Set(warnings)] };
}
