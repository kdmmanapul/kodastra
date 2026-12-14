/**
 * Structured data for search and answer engines. A plain <script>, not
 * next/script — it's data, not code. `<` is escaped so no string in the
 * payload can close the tag early (per the Next.js JSON-LD guide).
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
