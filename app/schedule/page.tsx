export default function SchedulePage() {
  return (
    <main className="min-h-screen bg-[#F7F1EA] text-[#2E2520]">
      {/* ================= NAVIGATION ================= */}
      <header className="border-b border-[#E7D8CF]/70 bg-[#F7F1EA]/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a
            href="/"
            className="text-sm font-semibold uppercase tracking-[0.3em] text-[#A56A5F]"
          >
            Demo Studio
          </a>

          <div className="hidden items-center gap-8 text-sm text-[#6F625B] md:flex">
            <a href="/" className="transition hover:text-[#A56A5F]">
              Home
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

      {/* ================= SCHEDULE HERO ================= */}
      <section className="px-6 py-24 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#A56A5F]">
          Schedule
        </p>

        <h1 className="mx-auto max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
          Book a photography session that fits your story.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#6F625B]">
          Choose the session type that fits your vision, share a few details,
            and we’ll follow up to confirm availability.
        </p>
      </section>

      {/* ================= SCHEDULE FORM ================= */}
      <section className="px-6 pb-28">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1.2fr]">
          {/* INFO CARD */}
          <aside className="rounded-3xl border border-[#E7D8CF] bg-white/60 p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-[#A56A5F]">
              Session Details
            </p>

            <h2 className="mt-4 text-4xl font-semibold">
              Start with a few simple details.
            </h2>

            <p className="mt-5 leading-7 text-[#6F625B]">
              Every session starts with a conversation so we can better understand your vision, style, and goals.
            </p>

            <div className="mt-8 space-y-5 text-[#6F625B]">
              <p>• Portrait, brand, or event sessions</p>
              <p>• Flexible date and time preferences</p>
              <p>• Short project notes for planning</p>
              <p>• Clear next step toward booking</p>
            </div>
          </aside>

          {/* FORM CARD */}
          <form className="rounded-3xl border border-[#E7D8CF] bg-white/70 p-8 shadow-sm">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#6F625B]">
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="Jane"
                  className="w-full rounded-2xl border border-[#E7D8CF] bg-[#F7F1EA] px-4 py-3 outline-none transition focus:border-[#A56A5F]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#6F625B]">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Doe"
                  className="w-full rounded-2xl border border-[#E7D8CF] bg-[#F7F1EA] px-4 py-3 outline-none transition focus:border-[#A56A5F]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-[#6F625B]">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="hello@example.com"
                  className="w-full rounded-2xl border border-[#E7D8CF] bg-[#F7F1EA] px-4 py-3 outline-none transition focus:border-[#A56A5F]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#6F625B]">
                  Session Type
                </label>
                <select className="w-full rounded-2xl border border-[#E7D8CF] bg-[#F7F1EA] px-4 py-3 outline-none transition focus:border-[#A56A5F]">
                  <option>Portrait Session</option>
                  <option>Brand Photography</option>
                  <option>Event Coverage</option>
                  <option>Not sure yet</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#6F625B]">
                  Preferred Date
                </label>
                <input
                  type="date"
                  className="w-full rounded-2xl border border-[#E7D8CF] bg-[#F7F1EA] px-4 py-3 outline-none transition focus:border-[#A56A5F]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-[#6F625B]">
                  Tell us about the shoot
                </label>
                <textarea
                  rows={5}
                  placeholder="Share the vibe, location ideas, timeline, or anything important."
                  className="w-full resize-none rounded-2xl border border-[#E7D8CF] bg-[#F7F1EA] px-4 py-3 outline-none transition focus:border-[#A56A5F]"
                />
              </div>
            </div>

            <button
              type="button"
              className="mt-8 rounded-full bg-[#A56A5F] px-8 py-3 text-sm font-medium text-white shadow-lg shadow-[#A56A5F]/20 transition hover:-translate-y-1 hover:bg-[#8F574E]"
            >
              Request Booking
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}