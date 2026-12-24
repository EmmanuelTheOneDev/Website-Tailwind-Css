export default function Header() {
  return (
    <header>
      {/* Announcement bar */}
      <div className="bg-black text-white">
        <div className="relative mx-auto flex items-center justify-center px-10 py-2 text-xs sm:text-sm">
          <p>
            Sign up and get 20% off your first order.{" "}
            <a href="#" className="underline underline-offset-2">
              Sign Up Now
            </a>
          </p>
          <button className="absolute right-4 cursor-pointer" aria-label="Close announcement">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mx-auto flex max-w-[1240px] items-center gap-4 px-4 py-6 md:gap-6">
        <a href="#" className="font-display text-2xl tracking-tight md:text-3xl">
          SHOP.CO
        </a>

        <ul className="hidden items-center gap-6 text-base md:flex">
          <li>
            <a href="#" className="flex items-center gap-1">
              Shop
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </a>
          </li>
          <li><a href="#">On Sale</a></li>
          <li><a href="#">New Arrivals</a></li>
          <li><a href="#">Brands</a></li>
        </ul>

        {/* Search */}
        <div className="hidden flex-1 items-center gap-3 rounded-full bg-[#F0F0F0] px-4 py-3 text-black/40 lg:flex">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full bg-transparent text-base outline-none placeholder:text-black/40"
          />
        </div>

        {/* Icons */}
        <div className="ml-auto flex items-center gap-4">
          <button aria-label="Search" className="cursor-pointer lg:hidden">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
          </button>
          <button aria-label="Cart" className="cursor-pointer">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
            </svg>
          </button>
          <button aria-label="Account" className="cursor-pointer">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
