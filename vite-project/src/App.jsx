import Header from "./components/Header";
import Hero from "./components/Hero";
import Brands from "./components/Brands";
import ProductSection from "./components/ProductSection";
import BrowseStyle from "./components/BrowseStyle";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import { newArrivals, topSelling } from "./data/products";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Brands />
        <ProductSection title="New Arrivals" products={newArrivals} />
        <div className="mx-auto max-w-[1240px] px-4">
          <hr className="border-black/10" />
        </div>
        <ProductSection title="Top Selling" products={topSelling} />
        <BrowseStyle />
        <Testimonials />
      </main>
      <Newsletter />
      <Footer />
    </>
  );
}

export default App;
