export function JsonLd({ data }: { data: object | object[] }) {
  const payload = Array.isArray(data) ? data : [data];
  const withContext = payload.map((item) =>
    "@context" in item ? item : { "@context": "https://schema.org", ...item },
  );
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(withContext.length === 1 ? withContext[0] : withContext) }} />
  );
}
