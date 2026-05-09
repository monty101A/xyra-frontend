import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { ProductGrid } from "@/components/product-grid";
import { TrustSection } from "@/components/trust-section";
import { Footer } from "@/components/footer";
import { Providers } from "@/components/providers";

export default function Home() {
  return (
    <Providers>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Features />
          <ProductGrid />
          <TrustSection />
        </main>
        <Footer />
      </div>
    </Providers>
  );
}
