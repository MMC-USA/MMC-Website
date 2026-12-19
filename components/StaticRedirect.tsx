export function StaticRedirect({ href, label }: { href: string; label: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${href}`} />
      <section className="shell py-40">
        <p className="text-lg text-plum">
          This page has moved to{" "}
          <a href={href} className="underline">
            {label}
          </a>
          .
        </p>
      </section>
    </>
  );
}
