import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/TestimonialsSection";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const additionalTestimonials = [
    {
      name: "Anita Patel",
      location: "Ahmedabad",
      rating: 5,
      text: "The personalized approach and attention to detail exceeded my expectations. My chronic fatigue is completely gone after the rejuvenation program.",
      treatment: "Rejuvenation Therapy",
      condition: "Chronic Fatigue"
    },
    {
      name: "Michael Thompson",
      location: "London, UK",
      rating: 5,
      text: "As someone who was skeptical about alternative medicine, I'm amazed by the results. My digestive issues have completely resolved.",
      treatment: "Panchakarma Detox",
      condition: "Digestive Issues"
    },
    {
      name: "Dr. Meera Singh",
      location: "Bangalore",
      rating: 5,
      text: "Even as a medical professional, I was impressed by the thoroughness and authenticity of the treatments. Highly recommended.",
      treatment: "Stress Management",
      condition: "Work Stress"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl font-playfair font-bold mb-6">
                Client Success Stories
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-inter">
                Read authentic experiences from clients who have transformed their health 
                through our Ayurvedic treatments and Panchakarma therapies.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Testimonials */}
        <TestimonialsSection />

        {/* Additional Testimonials */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-playfair font-bold mb-4">
                More Success Stories
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {additionalTestimonials.map((testimonial, index) => (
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
                      <div className="flex justify-between text-sm">
                        <span className="text-primary font-inter font-medium">
                          {testimonial.treatment}
                        </span>
                        <span className="text-muted-foreground font-inter">
                          {testimonial.condition}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Testimonials;