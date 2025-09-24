import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Leaf, Heart, Award } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl font-playfair font-bold mb-6">
                About Our Practice
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-inter">
                With over 25 years of experience in authentic Ayurvedic healing, 
                we are dedicated to restoring natural balance through traditional 
                Panchakarma therapies and personalized wellness programs.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-16">
              <div className="text-center">
                <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit">
                  <Leaf className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-playfair text-xl font-semibold mb-2">Traditional Methods</h3>
                <p className="text-muted-foreground font-inter">
                  Authentic Ayurvedic practices passed down through generations
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-playfair text-xl font-semibold mb-2">Holistic Care</h3>
                <p className="text-muted-foreground font-inter">
                  Treating the whole person - mind, body, and spirit
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-playfair text-xl font-semibold mb-2">Expert Practitioners</h3>
                <p className="text-muted-foreground font-inter">
                  Certified Ayurvedic doctors with decades of experience
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;