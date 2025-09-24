import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai",
      rating: 5,
      text: "The Panchakarma treatment completely transformed my health. After years of digestive issues, I finally found relief through their authentic Ayurvedic approach.",
      treatment: "21-Day Detox Program"
    },
    {
      name: "Dr. Rajesh Kumar",
      location: "Delhi",
      rating: 5,
      text: "As a modern physician, I was initially skeptical. But the results speak for themselves. This center truly understands the depth of Ayurvedic healing.",
      treatment: "Stress Management Program"
    },
    {
      name: "Sarah Johnson",
      location: "California, USA",
      rating: 5,
      text: "Traveled from the US for their authentic treatments. The personalized care and traditional methods exceeded all my expectations.",
      treatment: "Rejuvenation Therapy"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-playfair font-bold mb-4">
            Healing Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-inter">
            Real experiences from our clients who have transformed their health 
            through authentic Ayurvedic healing practices.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative border-border/50 hover:shadow-warm transition-all duration-300">
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary/30 mb-4" />
                
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                
                <p className="text-muted-foreground mb-6 font-inter italic">
                  "{testimonial.text}"
                </p>
                
                <div className="border-t pt-4">
                  <h4 className="font-playfair font-semibold text-lg">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-2 font-inter">
                    {testimonial.location}
                  </p>
                  <p className="text-sm text-primary font-inter font-medium">
                    {testimonial.treatment}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;