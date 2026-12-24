import hero from "../assets/hero.png";

const stats = [
  { value: "200+", label: "International Brands" },
  { value: "2,000+", label: "High-Quality Products" },
  { value: "30,000+", label: "Happy Customers" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F2F0F1]">
      <div className="mx-auto max-w-[1240px] px-4">
        <div className="py-10 md:max-w-[640px] md:py-20">
          <h1 className="font-display text-4xl leading-[1.05] uppercase md:text-[64px]">
            Find clothes that matches your style
          </h1>
          <p className="mt-6 max-w-[550px] text-black/60 md:mt-8 md:text-base">
            Browse through our diverse range of meticulously crafted garments, designed to bring
            out your individuality and cater to your sense of style.
          </p>
          <button className="mt-6 cursor-pointer rounded-full bg-black px-12 py-4 text-white transition hover:bg-black/80 md:mt-8 md:px-14">
            Shop Now
          </button>

          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-5 md:mt-12 md:flex-nowrap md:gap-x-0 md:divide-x md:divide-black/10">
            {stats.map((stat) => (
              <div key={stat.label} className="md:px-6 md:first:pl-0">
                <p className="text-2xl font-bold md:text-4xl">{stat.value}</p>
                <p className="text-xs text-black/60 md:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Photo bleeds to the right edge of the screen on desktop */}
      <img
        src={hero}
        alt="Two models wearing denim jackets and hoodies"
        className="w-full md:absolute md:bottom-0 md:right-0 md:h-full md:w-auto"
      />
    </section>
  );
}
