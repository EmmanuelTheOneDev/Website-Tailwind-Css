import Stars from "./Stars";

const reviews = [
  {
    name: "Sarah M.",
    text: "\"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.\"",
  },
  {
    name: "Alex K.",
    text: "\"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.\"",
  },
  {
    name: "James L.",
    text: "\"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.\"",
  },
];

function ArrowButton({ direction }) {
  return (
    <button aria-label={`${direction} reviews`} className="cursor-pointer">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        {direction === "Previous" ? (
          <path d="M19 12H5m0 0l7 7m-7-7l7-7" />
        ) : (
          <path d="M5 12h14m0 0l-7 7m7-7l-7-7" />
        )}
      </svg>
    </button>
  );
}

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-12 md:py-16">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl uppercase md:text-5xl">Our happy customers</h2>
        <div className="flex gap-3">
          <ArrowButton direction="Previous" />
          <ArrowButton direction="Next" />
        </div>
      </div>

      <div className="mt-6 flex gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mt-10">
        {reviews.map((review) => (
          <article
            key={review.name}
            className="min-w-[300px] flex-1 rounded-[20px] border border-black/10 p-6 md:min-w-[400px]"
          >
            <Stars rating={5} />
            <h3 className="mt-4 flex items-center gap-2 text-lg font-bold md:text-xl">
              {review.name}
              <svg width="20" height="20" viewBox="0 0 24 24" aria-label="Verified">
                <circle cx="12" cy="12" r="10" fill="#01AB31" />
                <path d="M8 12.5l2.7 2.7L16 9.5" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </h3>
            <p className="mt-2 text-sm text-black/60 md:text-base">{review.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
