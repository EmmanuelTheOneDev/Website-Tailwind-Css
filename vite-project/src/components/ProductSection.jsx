import Stars from "./Stars";

function ProductCard({ product }) {
  return (
    <article>
      <div className="overflow-hidden rounded-[20px] bg-[#F0EEED]">
        <img src={product.image} alt={product.name} className="aspect-square w-full object-cover" />
      </div>
      <h3 className="mt-3 text-base font-bold md:mt-4 md:text-lg">{product.name}</h3>
      <div className="mt-1 flex items-center gap-2 text-sm">
        <Stars rating={product.rating} />
        <span className="text-black/60">{product.rating}/5</span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span className="text-xl font-bold md:text-2xl">${product.price}</span>
        {product.oldPrice && (
          <span className="text-black/40 line-through">${product.oldPrice}</span>
        )}
        {product.discount && (
          <span className="rounded-full bg-[#FFEBEB] px-3 py-1 text-xs font-medium text-[#FF3333]">
            -{product.discount}%
          </span>
        )}
      </div>
    </article>
  );
}

export default function ProductSection({ title, products }) {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-12 md:py-16">
      <h2 className="text-center font-display text-3xl uppercase md:text-5xl">{title}</h2>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-12 md:grid-cols-4 md:gap-5">
        {products.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>

      <div className="mt-8 text-center md:mt-9">
        <button className="cursor-pointer rounded-full border border-black/10 px-14 py-3.5 font-medium transition hover:bg-black hover:text-white">
          View All
        </button>
      </div>
    </section>
  );
}
