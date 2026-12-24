import versace from "../assets/brand-versace.png";
import zara from "../assets/brand-zara.png";
import gucci from "../assets/brand-gucci.png";
import prada from "../assets/brand-prada.png";
import calvinKlein from "../assets/brand-calvin-klein.png";

const brands = [
  { name: "Versace", logo: versace },
  { name: "Zara", logo: zara },
  { name: "Gucci", logo: gucci },
  { name: "Prada", logo: prada },
  { name: "Calvin Klein", logo: calvinKlein },
];

export default function Brands() {
  return (
    <section className="bg-black">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4 py-6 md:justify-between md:py-10">
        {brands.map((brand) => (
          <img key={brand.name} src={brand.logo} alt={brand.name} className="h-6 w-auto md:h-10" />
        ))}
      </div>
    </section>
  );
}
