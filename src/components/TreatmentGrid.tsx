import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sparkles, Droplets, Sun, Moon } from 'lucide-react'

const treatments = [
  {
    icon: Sparkles,
    name: 'Brightening',
    products: '24 Products',
    color: 'text-accent',
    bgColor: 'bg-accent/10'
  },
  {
    icon: Droplets,
    name: 'Hydration',
    products: '32 Products',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10'
  },
  {
    icon: Sun,
    name: 'Anti-Aging',
    products: '18 Products',
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10'
  },
  {
    icon: Moon,
    name: 'Acne Care',
    products: '21 Products',
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10'
  }
]

export const TreatmentGrid = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Targeted Treatments
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Science-backed solutions for your specific skin concerns
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((treatment) => {
            const Icon = treatment.icon
            return (
              <Card 
                key={treatment.name}
                className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-2 hover:border-accent"
              >
                <CardContent className="p-8 text-center">
                  <div className={`${treatment.bgColor} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-10 h-10 ${treatment.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {treatment.name}
                  </h3>
                  <Badge variant="secondary" className="text-sm">
                    {treatment.products}
                  </Badge>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
