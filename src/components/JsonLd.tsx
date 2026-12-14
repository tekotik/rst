interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

/** Разметка schema.org отдаётся сервером и попадает в HTML до выполнения JavaScript. */
export default function JsonLd({ data }: JsonLdProps) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}
