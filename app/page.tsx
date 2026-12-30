import Navbar from "./Components/Navbar";
import Hero from "./Components/hero";
import AboutSection from "./Components/About";
import ProductsSection from "./Components/products";
import {
  FeaturedCollections,
  WhyChooseUs,
  QualityManufacturing,
  BusinessCapabilities,
  BulkEnquirySection,
} from "./Components/HeritageSections";
import Footer from "./Components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#1C1917] dark:bg-[#110E0D] dark:text-[#F5EFE6] flex flex-col justify-between transition-colors duration-300">
      <div>
        <Navbar overDarkHero />
        <Hero />
        <AboutSection />
        <FeaturedCollections />
        <ProductsSection />
        <WhyChooseUs />
        <QualityManufacturing />
        <BusinessCapabilities />
        <BulkEnquirySection />
      </div>
      <Footer />
    </main>
  );
}
