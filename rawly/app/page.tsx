import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductCatalog from "@/components/ProductCatalog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-rawly-cream">
        <Hero />
        <ProductCatalog />
      </main>
      <Footer />
    </>
  );
}
