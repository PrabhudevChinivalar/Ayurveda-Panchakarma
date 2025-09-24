import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, Heart, Star } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start space-x-2 mb-6">
              <Leaf className="h-5 w-5 text-primary" />
              <span className="text-sm font-inter font-medium text-primary uppercase tracking-wide">
                Authentic Ayurveda
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-playfair font-bold leading-tight mb-6">
              Healing Through
              <span className="block text-primary">Panchakarma</span>
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-normal text-muted-foreground">
                Traditional Wellness
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0 font-inter">
              Experience the ancient wisdom of Ayurveda through personalized Panchakarma 
              therapies. Detoxify, rejuvenate, and restore your natural balance with our 
              time-tested healing practices.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-inter">
                Book Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="font-inter">
                Learn About Panchakarma
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-12 flex items-center justify-center lg:justify-start space-x-8">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground font-inter">500+ Satisfied Clients</p>
              </div>
              <div className="text-center">
                <Heart className="h-6 w-6 text-primary mx-auto mb-1" />
                <p className="text-sm text-muted-foreground font-inter">25+ Years Experience</p>
              </div>
            </div>
          </div>
          
          {/* Right Content - Image Placeholder */}
          <div className="relative">
            <div className="aspect-[4/5] bg-gradient-to-br from-secondary/20 to-primary/10 rounded-2xl overflow-hidden shadow-warm">
              <div className="w-full h-full bg-muted/20 flex items-center justify-center">
                <div className="text-center">
                  <Leaf className="h-16 w-16 text-primary mx-auto mb-4 opacity-60" />
                  <p className="text-muted-foreground font-inter">
                    Serene therapy session image
                  </p>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-accent/20 rounded-full p-4">
              <Leaf className="h-8 w-8 text-accent" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-primary/20 rounded-full p-3">
              <Heart className="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;