import { Button } from '@/components/ui/button'

export const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary via-primary/95 to-primary/90">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
          Ready to Transform Your Skin?
        </h2>
        <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Join thousands who've discovered the secret to radiant, healthy skin with our curated K-beauty collection
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button 
            size="lg" 
            variant="secondary"
            className="text-lg px-8 py-6"
          >
            Shop Skincare
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="text-lg px-8 py-6 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
          >
            View All Products
          </Button>
        </div>
      </div>
    </section>
  )
}
