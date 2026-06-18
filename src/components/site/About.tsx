export function About() {
  return (
    <section id="about" className="border-t border-slate-100 bg-white px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          Crafted with Intention
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-slate-600">
          This store is a demonstration of premium ecommerce design paired with
          enterprise-grade SEO management. Every product, meta tag, and structured
          data schema is managed through our advanced admin panel — ensuring your
          storefront ranks beautifully while looking exceptional.
        </p>
        <div className="mt-12 grid gap-6 text-left sm:grid-cols-3">
          {[
            {
              title: "Premium Products",
              description:
                "Handpicked items with detailed descriptions and rich imagery.",
            },
            {
              title: "SEO Optimized",
              description:
                "Dynamic meta tags, Open Graph, and JSON-LD powered by your admin data.",
            },
            {
              title: "Built to Scale",
              description:
                "Supabase backend with Prisma ORM for reliable, type-safe data management.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-100 bg-slate-50/50 p-6"
            >
              <h3 className="font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
