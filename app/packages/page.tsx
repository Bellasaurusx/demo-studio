export default function PackagesPage() {
  return (
    <main className="min-h-screen bg-[#F7F1EA] text-[#2E2520]">
      {/* ================= NAVIGATION ================= */}
      <header className="border-b border-[#E7D8CF]/70 bg-[#F7F1EA]/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-sm font-semibold uppercase tracking-[0.3em] text-[#A56A5F]">
            Demo Studio
          </a>

          <div className="hidden items-center gap-8 text-sm text-[#6F625B] md:flex">
            <a href="/" className="transition hover:text-[#A56A5F]">Home</a>
            <a href="/portfolio" className="transition hover:text-[#A56A5F]">Portfolio</a>
            <a href="/packages" className="transition hover:text-[#A56A5F]">Packages</a>
            <a href="/schedule" className="transition hover:text-[#A56A5F]">
              Book Now
            </a>
          </div>
        </nav>
      </header>

      {/* ================= PACKAGES HERO ================= */}
      <section className="px-6 py-24 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#A56A5F]">
          Packages
        </p>

        <h1 className="mx-auto max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
          Photography packages for every kind of story.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#6F625B]">
          Simple package options designed for portraits, brand sessions, and intimate events.
        </p>
      </section>

      {/* ================= PACKAGE CARDS ================= */}
      <section className="px-6 pb-28">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            {
              title: "Portrait Session",
              price: "$350",
              details: ["60-minute session", "One location", "25 edited images", "Online gallery"],
            },
            {
              title: "Brand Session",
              price: "$750",
              details: ["Half-day shoot", "Shot list planning", "60 edited images", "Commercial usage"],
            },
            {
              title: "Event Coverage",
              price: "$1,200",
              details: ["Up to 4 hours", "Candid + detail shots", "100 edited images", "Online gallery"],
            },
          ].map((pkg) => (
            <article
              key={pkg.title}
              className="rounded-3xl border border-[#E7D8CF] bg-white/60 p-8 shadow-sm"
            >
              <h2 className="text-3xl font-semibold">{pkg.title}</h2>
              <p className="mt-4 text-4xl font-semibold text-[#A56A5F]">{pkg.price}</p>

              <ul className="mt-8 space-y-4 text-[#6F625B]">
                {pkg.details.map((detail) => (
                  <li key={detail}>• {detail}</li>
                ))}
              </ul>

              <a
                href="/#contact"
                className="mt-8 inline-block rounded-full bg-[#A56A5F] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#8F574E]"
              >
                Inquire Now
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}