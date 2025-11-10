import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import heroImage from '@/assets/hero-glass-skin.jpg'

export const HeroSection = () => {
  return (
    <section className="relative h-[600px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
      </div>
      
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            Achieve Your
            <span className="block bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Glass Skin
            </span>
          </h1>
          <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Discover authentic K-beauty skincare that transforms your routine into a ritual of self-care
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Shop Skincare
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Take Skin Quiz
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
