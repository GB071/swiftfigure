// Table of contents at the top of an article. No "current section"
// highlight: this list sits above the article (not in a sticky sidebar), so
// a highlight would only ever be seen when stale.

export type TocHead = { id: string; label: string };

export function Toc({ heads }: { heads: TocHead[] }) {
  return (
    <nav className="toc" aria-label="On this page">
      <h2>On this page</h2>
      <ul>
        {heads.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`} dangerouslySetInnerHTML={{ __html: h.label }} />
          </li>
        ))}
        <li>
          <a href="#faq">Frequently asked questions</a>
        </li>
      </ul>
    </nav>
  );
}
