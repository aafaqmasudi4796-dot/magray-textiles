import Navbar from "./Components/Navbar";
import Hero from "./Components/hero";
import AboutSection from "./Components/About";
import ProductsSection from "./Components/products";
import Footer from "./Components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F6F2] text-slate-900 dark:bg-[#07060D] dark:text-slate-100 flex flex-col justify-between transition-colors duration-300">
      <div>
        <Navbar />
        <Hero />
        <AboutSection />
        <ProductsSection />
      </div>
      <Footer />
    </main>
  );
}
