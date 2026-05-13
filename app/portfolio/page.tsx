export default function PortfolioPage() {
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

      {/* ================= PORTFOLIO HERO ================= */}
      <section className="px-6 py-24 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#A56A5F]">
          Portfolio
        </p>

        <h1 className="mx-auto max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
          A curated look at portraits, brands, and event details.
        </h1>
      </section>

      {/* ================= PORTFOLIO GRID ================= */}
      <section className="px-6 pb-28">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
          ].map((image, index) => (
            <div
              key={image}
              className="group h-96 overflow-hidden rounded-3xl border border-[#E7D8CF] bg-white/60 shadow-sm"
            >
              <img
                src={image}
                alt={`Photography portfolio example ${index + 1}`}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}