import casual from "../assets/style-casual.png";
import formal from "../assets/style-formal.png";
import party from "../assets/style-party.png";
import gym from "../assets/style-gym.png";

export default function BrowseStyle() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 pt-4 md:pt-6">
      <div className="rounded-[40px] bg-[#F0F0F0] px-6 py-10 md:px-16 md:py-16">
        <h2 className="text-center font-display text-3xl uppercase md:text-5xl">
          Browse by dress style
        </h2>

        {/* Row 1: narrow card + wide card */}
        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-[1fr_1.68fr] md:gap-5">
          <img src={casual} alt="Casual style" className="h-full w-full rounded-[20px] object-cover" />
          <img src={formal} alt="Formal style" className="h-full w-full rounded-[20px] object-cover" />
        </div>

        {/* Row 2: wide card + narrow card */}
        <div className="mt-4 grid gap-4 md:mt-5 md:grid-cols-[1.68fr_1fr] md:gap-5">
          <img src={party} alt="Party style" className="h-full w-full rounded-[20px] object-cover" />
          <img src={gym} alt="Gym style" className="h-full w-full rounded-[20px] object-cover" />
        </div>
      </div>
    </section>
  );
}
