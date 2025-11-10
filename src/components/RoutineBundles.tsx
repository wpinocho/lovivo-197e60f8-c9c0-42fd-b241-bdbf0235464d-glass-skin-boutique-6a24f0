import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Check } from 'lucide-react'

const bundles = [
  {
    name: 'Morning Glow',
    price: 89,
    originalPrice: 120,
    steps: ['Gentle Cleanser', 'Vitamin C Serum', 'Hydrating Cream', 'SPF 50+ Sunscreen'],
    badge: 'Best Seller'
  },
  {
    name: 'Night Repair',
    price: 95,
    originalPrice: 135,
    steps: ['Oil Cleanser', 'Retinol Serum', 'Peptide Cream', 'Sleeping Mask'],
    badge: 'Most Popular'
  },
  {
    name: 'Glass Skin Starter',
    price: 75,
    originalPrice: 100,
    steps: ['Foam Cleanser', 'Essence', 'Sheet Mask Set', 'Gel Moisturizer'],
    badge: 'New'
  }
]

export const RoutineBundles = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Complete Routine Bundles
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Curated sets for your perfect skincare routine. Save up to 30%
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bundles.map((bundle) => (
            <Card key={bundle.name} className="relative overflow-hidden border-2 hover:border-accent transition-all duration-300 hover:shadow-xl">
              <div className="absolute top-4 right-4">
                <Badge className="bg-accent text-accent-foreground">
                  {bundle.badge}
                </Badge>
              </div>
              
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {bundle.name}
                </h3>
                
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-bold text-foreground">
                    ${bundle.price}
                  </span>
                  <span className="text-lg text-muted-foreground line-through">
                    ${bundle.originalPrice}
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  {bundle.steps.map((step, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="bg-accent/20 rounded-full p-1 mt-0.5">
                        <Check className="w-4 h-4 text-accent" />
                      </div>
                      <span className="text-foreground">{step}</span>
                    </div>
                  ))}
                </div>

                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                  Add Bundle to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
