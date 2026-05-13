export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F1EA] text-[#2E2520]">

      {/* ================= NAVIGATION ================= */}
      <header className="fixed left-0 top-0 z-50 w-full border-b border-[#E7D8CF]/70 bg-[#F7F1EA]/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-sm font-semibold uppercase tracking-[0.3em] text-[#A56A5F]">
            Demo Studio
          </a>

          <div className="hidden items-center gap-8 text-sm text-[#6F625B] md:flex">
            <a href="#services" className="transition hover:text-[#A56A5F]">
              Services
            </a>
            <a href="/portfolio" className="transition hover:text-[#A56A5F]">
              Portfolio
            </a>
            <a href="/packages" className="transition hover:text-[#A56A5F]">
              Packages
            </a>
            <a href="/schedule" className="transition hover:text-[#A56A5F]">
              Book Now
            </a>
          </div>
        </nav>
      </header>

      {/* ================= HERO SECTION ================= */}
      <section className="relative flex min-h-screen items-center justify-center px-6 pt-28 text-center">

        {/* BACKGROUND GLOW */}
        <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-[#D9A79A]/40 blur-3xl" />
        <div className="absolute bottom-12 right-10 h-64 w-64 rounded-full bg-[#C8A27D]/30 blur-3xl" />

        <div className="relative z-10 max-w-4xl">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#A56A5F]">
            Demo Studio
          </p>

          <h1 className="text-5xl font-semibold leading-tight md:text-7xl">
            Natural, editorial-style photography for portraits, brands, and intimate events.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#6F625B]">
            Timeless imagery crafted for modern brands, intimate events, and authentic moments.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="/schedule"
              className="rounded-full bg-[#A56A5F] px-8 py-3 text-sm font-medium text-white shadow-lg shadow-[#A56A5F]/20 transition hover:-translate-y-1 hover:bg-[#8F574E]"
            >
              Book a Session
            </a>

            <a
              href="/portfolio"
              className="rounded-full border border-[#A56A5F] px-8 py-3 text-sm font-medium text-[#A56A5F] transition hover:-translate-y-1 hover:bg-[#EFE2DA]"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section id="services" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#A56A5F]">
              Services
            </p>

            <h2 className="text-4xl font-semibold md:text-5xl">
              Photography services designed to make every session feel intentional.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Portrait Sessions",
                description:
                  "Clean, natural portraits for individuals, couples, creatives, and personal branding.",
              },
              {
                title: "Brand Photography",
                description:
                  "Editorial-style imagery for small businesses, makers, products, and online campaigns.",
              },
              {
                title: "Event Coverage",
                description:
                  "Thoughtful photography for intimate events, styled gatherings, launches, and celebrations.",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="rounded-3xl border border-[#E7D8CF] bg-white/50 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#A56A5F]/10"
              >
                <h3 className="text-2xl font-semibold">{service.title}</h3>
                <p className="mt-4 leading-7 text-[#6F625B]">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIAL SECTION ================= */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-[#E7D8CF] bg-white/60 p-10 text-center shadow-sm md:p-16">

          <p className="text-sm uppercase tracking-[0.3em] text-[#A56A5F]">
            Client Experience
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-semibold leading-relaxed md:text-5xl">
            “The photos felt natural, polished, and completely true to who we are.”
          </h2>

          <p className="mt-8 text-sm uppercase tracking-[0.25em] text-[#6F625B]">
            Demo Client • Portrait Session
          </p>

        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section
        id="contact"
        className="relative overflow-hidden px-6 pb-28 pt-10"
      >

        {/* BACKGROUND ACCENT */}
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#D9A79A]/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-4xl rounded-[2rem] bg-[#2E2520] px-8 py-16 text-center text-white shadow-2xl md:px-16">

          <p className="text-sm uppercase tracking-[0.3em] text-[#D9B6AA]">
            Let’s Work Together
          </p>

          <h2 className="mt-6 text-4xl font-semibold md:text-6xl">
            Ready to book your next session?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#D8CCC5]">
            Whether you’re planning a portrait session, brand shoot, or special event, we’d love to hear more about your vision.
          </p>

          {/* CONTACT BUTTONS */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <a
              href="/schedule"
              className="rounded-full bg-white px-8 py-3 text-sm font-medium text-[#2E2520] transition hover:-translate-y-1"
            >
              Schedule a Session
            </a>

            <a
              href="/packages"
              className="rounded-full border border-white/30 px-8 py-3 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-white/10"
            >
              View Packages
            </a>

          </div>

        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-[#E7D8CF] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-[#6F625B] md:flex-row">

          <p>© 2026 Demo Studio. Photography website demo.</p>

          <div className="flex items-center gap-6">
            <a href="#" className="transition hover:text-[#A56A5F]">
              Instagram
            </a>

            <a href="#work" className="transition hover:text-[#A56A5F]">
              Portfolio
            </a>

            <a href="#contact" className="transition hover:text-[#A56A5F]">
              Contact
            </a>
          </div>

        </div>
      </footer>

    </main>
  );
}