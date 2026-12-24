export default function Newsletter() {
  return (
    <section className="mx-auto max-w-[1240px] px-4">
      {/* -mb-20 makes the box overlap into the gray footer */}
      <div className="relative z-10 flex flex-col gap-6 rounded-[20px] bg-black px-6 py-8 md:-mb-20 md:flex-row md:items-center md:justify-between md:px-16 md:py-9">
        <h2 className="font-display text-2xl leading-tight text-white uppercase md:max-w-[650px] md:text-[40px]">
          Stay upto date about our latest offers
        </h2>

        <form className="flex w-full flex-col gap-3 md:w-[350px]" onSubmit={(e) => e.preventDefault()}>
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-black/40">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M2 7l10 6L22 7" />
            </svg>
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full bg-transparent text-sm outline-none placeholder:text-black/40"
            />
          </div>
          <button className="cursor-pointer rounded-full bg-white px-4 py-3 font-medium transition hover:bg-white/80">
            Subscribe to Newsletter
          </button>
        </form>
      </div>
    </section>
  );
}
