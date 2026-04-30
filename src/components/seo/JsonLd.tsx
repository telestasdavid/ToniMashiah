export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // The data has been pruned of empty values; safe to stringify.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
