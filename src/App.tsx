import { useState } from 'react';
import type { Product } from './data/products';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { HowToBuySection } from './components/HowToBuySection';
import { ShippingSection } from './components/ShippingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { OrderModal } from './components/OrderModal';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />

      <main>
        <Hero />
        <CatalogSection onSelectProduct={setSelectedProduct} />
        <HowToBuySection />
        <ShippingSection />
        <TestimonialsSection />
      </main>

      <Footer />

      <OrderModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
