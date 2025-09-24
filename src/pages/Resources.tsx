import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Video, FileText } from "lucide-react";

const Resources = () => {
  const blogPosts = [
    {
      title: "Understanding Your Dosha: A Complete Guide",
      excerpt: "Learn about the three doshas and how they influence your health and well-being",
      date: "March 15, 2024",
      readTime: "8 min read"
    },
    {
      title: "Seasonal Ayurvedic Living: Spring Detox",
      excerpt: "Discover how to align your lifestyle with seasonal changes for optimal health",
      date: "March 10, 2024", 
      readTime: "6 min read"
    },
    {
      title: "The Science Behind Panchakarma",
      excerpt: "Explore the scientific evidence supporting traditional Panchakarma therapies",
      date: "March 5, 2024",
      readTime: "10 min read"
    }
  ];

  const faqs = [
    {
      question: "What is Panchakarma?",
      answer: "Panchakarma is a five-step detoxification and rejuvenation process in Ayurveda that helps eliminate toxins from the body and restore natural balance."
    },
    {
      question: "How long does a typical treatment last?",
      answer: "Treatment duration varies based on individual needs, ranging from single sessions to comprehensive 21-day programs."
    },
    {
      question: "Is Ayurveda safe?",
      answer: "When practiced by qualified practitioners, Ayurveda is very safe. All our treatments are customized based on individual constitution and health status."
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
                Resources & Knowledge
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-inter">
                Explore our comprehensive collection of educational resources, blog posts, 
                and frequently asked questions about Ayurveda and Panchakarma.
              </p>
            </div>

            <Tabs defaultValue="blog" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="blog" className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Blog Posts
                </TabsTrigger>
                <TabsTrigger value="guides" className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Guides
                </TabsTrigger>
                <TabsTrigger value="faq" className="flex items-center gap-2">
                  <Video className="h-4 w-4" />
                  FAQ
                </TabsTrigger>
              </TabsList>

              <TabsContent value="blog">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {blogPosts.map((post, index) => (
                    <Card key={index} className="border-border/50 hover:shadow-soft transition-all duration-300">
                      <CardHeader>
                        <CardTitle className="font-playfair text-lg line-clamp-2">{post.title}</CardTitle>
                        <div className="flex justify-between text-sm text-muted-foreground font-inter">
                          <span>{post.date}</span>
                          <span>{post.readTime}</span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4 font-inter">{post.excerpt}</p>
                        <Button variant="outline" className="w-full">Read More</Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="guides">
                <div className="text-center py-16">
                  <BookOpen className="h-16 w-16 text-primary mx-auto mb-4 opacity-60" />
                  <h3 className="text-xl font-playfair font-semibold mb-2">Comprehensive Guides</h3>
                  <p className="text-muted-foreground font-inter mb-6">
                    Detailed guides and educational materials coming soon.
                  </p>
                  <Button>Get Notified</Button>
                </div>
              </TabsContent>

              <TabsContent value="faq">
                <div className="max-w-4xl mx-auto space-y-6">
                  {faqs.map((faq, index) => (
                    <Card key={index} className="border-border/50">
                      <CardHeader>
                        <CardTitle className="font-playfair text-lg">{faq.question}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground font-inter">{faq.answer}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Resources;