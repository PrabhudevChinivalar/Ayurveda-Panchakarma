import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Therapies = () => {
  const therapies = [
    {
      name: "Abhyanga",
      description: "Full body oil massage with warm herbal oils",
      duration: "60-90 minutes",
      benefits: ["Improves circulation", "Reduces stress", "Nourishes skin"]
    },
    {
      name: "Shirodhara", 
      description: "Continuous pouring of warm oil on the forehead",
      duration: "45-60 minutes",
      benefits: ["Calms nervous system", "Improves sleep", "Reduces anxiety"]
    },
    {
      name: "Panchakarma Detox",
      description: "Complete five-step purification process",
      duration: "7-21 days",
      benefits: ["Deep detoxification", "Restores balance", "Rejuvenates body"]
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
                Our Therapies
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-inter">
                Discover our range of authentic Ayurvedic therapies designed to 
                restore balance, promote healing, and enhance overall well-being.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {therapies.map((therapy, index) => (
                <Card key={index} className="border-border/50 hover:shadow-soft transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="font-playfair text-xl">{therapy.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 font-inter">{therapy.description}</p>
                    <p className="text-sm text-primary font-medium mb-4 font-inter">
                      Duration: {therapy.duration}
                    </p>
                    <div className="mb-6">
                      <h4 className="font-semibold mb-2 font-inter">Benefits:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {therapy.benefits.map((benefit, idx) => (
                          <li key={idx} className="font-inter">• {benefit}</li>
                        ))}
                      </ul>
                    </div>
                    <Button className="w-full">Book Session</Button>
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

export default Therapies;