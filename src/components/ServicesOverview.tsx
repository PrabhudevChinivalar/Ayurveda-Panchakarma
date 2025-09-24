import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Droplets, Leaf, Heart, Sparkles } from "lucide-react";

const ServicesOverview = () => {
  const services = [
    {
      icon: Droplets,
      title: "Panchakarma Detox",
      description: "Complete purification therapy to eliminate toxins and restore balance",
      features: ["Abhyanga massage", "Steam therapy", "Herbal treatments"],
    },
    {
      icon: Leaf,
      title: "Ayurvedic Consultation",
      description: "Personalized assessment of your constitution and health needs",
      features: ["Dosha analysis", "Pulse diagnosis", "Custom treatment plan"],
    },
    {
      icon: Heart,
      title: "Rejuvenation Therapy",
      description: "Rasayana treatments to slow aging and enhance vitality",
      features: ["Anti-aging therapies", "Immunity boosting", "Energy restoration"],
    },
    {
      icon: Sparkles,
      title: "Wellness Programs",
      description: "Comprehensive packages for specific health goals and conditions",
      features: ["Weight management", "Stress relief", "Chronic conditions"],
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-playfair font-bold mb-4">
            Our Healing Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-inter">
            Discover authentic Ayurvedic therapies designed to restore your natural balance 
            and promote lasting wellness through time-tested healing practices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="group hover:shadow-soft transition-all duration-300 border-border/50">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-playfair text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="mb-4 font-inter">
                    {service.description}
                  </CardDescription>
                  <ul className="text-sm text-muted-foreground space-y-1 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="font-inter">• {feature}</li>
                    ))}
                  </ul>
                  <Button variant="outline" size="sm" className="w-full">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;