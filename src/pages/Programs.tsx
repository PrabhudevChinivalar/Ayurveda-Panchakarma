import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Programs = () => {
  const programs = [
    {
      name: "Complete Detox Program",
      duration: "21 Days",
      price: "₹45,000",
      popular: true,
      description: "Comprehensive Panchakarma detoxification with personalized therapies",
      includes: ["Daily consultations", "Customized treatments", "Herbal medicines", "Dietary guidance", "Yoga sessions"]
    },
    {
      name: "Stress Relief Package",
      duration: "14 Days", 
      price: "₹28,000",
      popular: false,
      description: "Specialized program to reduce stress and anxiety through Ayurvedic methods",
      includes: ["Shirodhara therapy", "Meditation sessions", "Stress counseling", "Relaxation techniques", "Follow-up support"]
    },
    {
      name: "Weight Management Program",
      duration: "30 Days",
      price: "₹35,000",
      popular: false,
      description: "Natural weight management through Ayurvedic principles and lifestyle changes",
      includes: ["Body constitution analysis", "Customized diet plan", "Herbal supplements", "Exercise guidance", "Monthly follow-ups"]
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
                Wellness Programs
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-inter">
                Comprehensive healing programs designed to address specific health goals 
                through personalized Ayurvedic treatments and lifestyle guidance.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programs.map((program, index) => (
                <Card key={index} className={`relative border-border/50 hover:shadow-soft transition-all duration-300 ${program.popular ? 'border-primary/50' : ''}`}>
                  {program.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader>
                    <CardTitle className="font-playfair text-xl">{program.name}</CardTitle>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-primary">{program.price}</span>
                      <span className="text-sm text-muted-foreground font-inter">{program.duration}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6 font-inter">{program.description}</p>
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3 font-inter">Program Includes:</h4>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        {program.includes.map((item, idx) => (
                          <li key={idx} className="font-inter flex items-start">
                            <span className="text-primary mr-2">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button className="w-full" variant={program.popular ? "default" : "outline"}>
                      Book Program
                    </Button>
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

export default Programs;