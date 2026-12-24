import socials from "../assets/footer-social.png";
import payments from "../assets/footer-payments.png";

const columns = [
  { title: "Company", links: ["About", "Features", "Works", "Career"] },
  { title: "Help", links: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"] },
  { title: "FAQ", links: ["Account", "Manage Deliveries", "Orders", "Payments"] },
  { title: "Resources", links: ["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"] },
];

export default function Footer() {
  return (
    <footer className="bg-[#F0F0F0]">
      {/* pt-24 leaves room for the newsletter box overlapping from above */}
      <div className="mx-auto max-w-[1240px] px-4 pt-12 md:pt-24">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] md:gap-8 md:pb-16">
          <div>
            <a href="#" className="font-display text-2xl md:text-3xl">SHOP.CO</a>
            <p className="mt-5 max-w-[250px] text-sm text-black/60">
              We have clothes that suits your style and which you're proud to wear. From women to
              men.
            </p>
            <img src={socials} alt="Twitter, Facebook, Instagram and GitHub" className="mt-6 h-6 w-auto" />
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-medium uppercase tracking-[0.18em]">{column.title}</h3>
              <ul className="mt-5 space-y-4 text-black/60">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-black">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="border-black/10" />

        <div className="flex flex-col items-center gap-4 py-6 md:flex-row md:justify-between">
          <p className="text-sm text-black/60">Shop.co © 2000-2023, All Rights Reserved</p>
          <img src={payments} alt="Visa, Mastercard, PayPal, Apple Pay and Google Pay" className="h-10 w-auto" />
        </div>
      </div>
    </footer>
  );
}
