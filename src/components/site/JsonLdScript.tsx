type JsonLdScriptProps = {
  schemas: unknown;
};

export function JsonLdScript({ schemas }: JsonLdScriptProps) {
  const items = Array.isArray(schemas) ? schemas : [];
  if (items.length === 0) return null;

  return (
    <>
      {items.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
