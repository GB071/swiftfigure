import { jsonErrorPlace } from "@/formulas/data-convert";

/**
 * Shows where invalid JSON breaks: the line and column, and that part of the
 * line with a caret under the first bad character. Renders nothing for valid
 * or empty input. Used by the JSON formatter and the JSON validator.
 */
export function JsonErrorView({ src }: { src: string }) {
  if (!src.trim()) return null;
  const at = jsonErrorPlace(src);
  if (!at) return null;
  return (
    <div id="errPlace" className="mt-2">
      <div style={{ fontSize: 14, fontWeight: 600, color: "var(--danger)" }}>
        Line {at.line}, column {at.column}
      </div>
      <pre
        aria-label={`Line ${at.line}, column ${at.column}`}
        style={{
          margin: "6px 0 0",
          padding: "10px 12px",
          background: "#fef2f2",
          borderLeft: "3px solid var(--danger)",
          borderRadius: 6,
          fontSize: 13,
          lineHeight: 1.5,
          overflowX: "auto",
        }}
      >
        {at.excerpt}
        {"\n"}
        <span style={{ color: "var(--danger)", fontWeight: 700 }}>{" ".repeat(at.caret)}^</span>
      </pre>
    </div>
  );
}
