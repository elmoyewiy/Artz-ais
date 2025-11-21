import { Categories } from "./categories";
import { FeaturedProducts } from "./featuredproduct";
import { Footer } from "./footer";
import { Hero } from "./hero";
import { Navbar } from "./navbar";
import { Reviews } from "./reviews";
import { Showcase } from "./showcase";

export default function AIGallery() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <Hero />
      <Showcase />
      <FeaturedProducts />
      <Categories />
      <Reviews />
      <Footer />
    </div>
  );
}
