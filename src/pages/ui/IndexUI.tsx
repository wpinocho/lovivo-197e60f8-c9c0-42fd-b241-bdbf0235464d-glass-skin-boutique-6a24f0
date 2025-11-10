import { ProductCard } from '@/components/ProductCard';
import { CollectionCard } from '@/components/CollectionCard';
import { FloatingCart } from '@/components/FloatingCart';
import { NewsletterSection } from '@/components/NewsletterSection';
import { EcommerceTemplate } from '@/templates/EcommerceTemplate';
import { HeroSection } from '@/components/HeroSection';
import { SkinTypeCollections } from '@/components/SkinTypeCollections';
import { TreatmentGrid } from '@/components/TreatmentGrid';
import { RoutineBundles } from '@/components/RoutineBundles';
import { SPFComparer } from '@/components/SPFComparer';
import { CTASection } from '@/components/CTASection';
import type { UseIndexLogicReturn } from '@/components/headless/HeadlessIndex';

/**
 * EDITABLE UI - IndexUI
 * 
 * Interfaz completamente editable para la página principal.
 * El agente IA puede modificar colores, textos, layout, etc.
 */

interface IndexUIProps {
  logic: UseIndexLogicReturn;
}

export const IndexUI = ({ logic }: IndexUIProps) => {
  const {
    filteredProducts,
  } = logic;

  return (
    <EcommerceTemplate 
      showCart={true}
    >
      <HeroSection />
      
      <SkinTypeCollections />
      
      <TreatmentGrid />
      
      {/* Featured Products Section */}
      {filteredProducts.length > 0 && (
        <section className="py-20 bg-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Featured Products
              </h2>
              <p className="text-lg text-muted-foreground">
                Handpicked bestsellers loved by our community
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
      
      <RoutineBundles />
      
      <SPFComparer />
      
      <CTASection />
      
      <NewsletterSection />

      <FloatingCart />
    </EcommerceTemplate>
  );
};
