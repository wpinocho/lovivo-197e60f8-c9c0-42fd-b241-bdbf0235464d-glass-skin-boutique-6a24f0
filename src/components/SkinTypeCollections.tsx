import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import oilyImage from '@/assets/collection-oily.jpg'
import dryImage from '@/assets/collection-dry.jpg'
import sensitiveImage from '@/assets/collection-sensitive.jpg'
import combinationImage from '@/assets/collection-combination.jpg'

const skinTypes = [
  {
    name: 'Oily Skin',
    description: 'Oil control & pore refining',
    image: oilyImage,
    color: 'from-accent/20 to-accent/5'
  },
  {
    name: 'Dry Skin',
    description: 'Deep hydration & nourishment',
    image: dryImage,
    color: 'from-secondary/40 to-secondary/10'
  },
  {
    name: 'Sensitive Skin',
    description: 'Gentle & calming formulas',
    image: sensitiveImage,
    color: 'from-muted to-muted/50'
  },
  {
    name: 'Combination Skin',
    description: 'Balance & harmony',
    image: combinationImage,
    color: 'from-accent/10 to-secondary/20'
  }
]

export const SkinTypeCollections = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Shop by Skin Type
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Personalized solutions for your unique skin needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skinTypes.map((type) => (
            <Card key={type.name} className="group overflow-hidden border-2 hover:border-accent transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-0">
                <div className="relative aspect-square overflow-hidden">
                  <img 
                    src={type.image}
                    alt={type.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${type.color} opacity-60`} />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {type.name}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {type.description}
                  </p>
                  <Button variant="outline" className="w-full group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-colors">
                    Explore
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
