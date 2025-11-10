import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Check, X } from 'lucide-react'

const sunscreens = [
  {
    name: 'Daily UV Shield',
    spf: 30,
    price: 24,
    features: {
      waterResistant: true,
      noWhiteCast: true,
      mattifying: false,
      tinted: false,
      chemicalFilter: true
    }
  },
  {
    name: 'Aqua Sun Gel',
    spf: 50,
    price: 32,
    features: {
      waterResistant: true,
      noWhiteCast: true,
      mattifying: true,
      tinted: false,
      chemicalFilter: true
    },
    recommended: true
  },
  {
    name: 'Mineral Defense',
    spf: 45,
    price: 28,
    features: {
      waterResistant: false,
      noWhiteCast: true,
      mattifying: false,
      tinted: true,
      chemicalFilter: false
    }
  }
]

const featureLabels = {
  waterResistant: 'Water Resistant',
  noWhiteCast: 'No White Cast',
  mattifying: 'Mattifying',
  tinted: 'Tinted',
  chemicalFilter: 'Chemical Filter'
}

export const SPFComparer = () => {
  const [selectedProducts, setSelectedProducts] = useState<number[]>([1])

  const toggleProduct = (index: number) => {
    if (selectedProducts.includes(index)) {
      setSelectedProducts(selectedProducts.filter(i => i !== index))
    } else {
      setSelectedProducts([...selectedProducts, index])
    }
  }

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            SPF Comparison Tool
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find your perfect sun protection match
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sunscreens.map((product, index) => {
            const isSelected = selectedProducts.includes(index)
            
            return (
              <Card 
                key={product.name}
                className={`relative transition-all duration-300 ${
                  isSelected 
                    ? 'border-2 border-accent shadow-lg scale-105' 
                    : 'border-2 border-border hover:border-accent/50'
                }`}
              >
                {product.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-accent text-accent-foreground">
                      Recommended
                    </Badge>
                  </div>
                )}

                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-center gap-3 mb-3">
                      <Badge variant="secondary" className="text-lg px-4 py-1">
                        SPF {product.spf}
                      </Badge>
                      <span className="text-2xl font-bold text-foreground">
                        ${product.price}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {Object.entries(product.features).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {featureLabels[key as keyof typeof featureLabels]}
                        </span>
                        {value ? (
                          <Check className="w-5 h-5 text-accent" />
                        ) : (
                          <X className="w-5 h-5 text-muted-foreground/30" />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <Button 
                      className="w-full"
                      variant={isSelected ? "default" : "outline"}
                      onClick={() => toggleProduct(index)}
                    >
                      {isSelected ? 'Selected' : 'Compare'}
                    </Button>
                    <Button 
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
