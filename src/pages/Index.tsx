import HeroSection from "@/components/HeroSection";
import ServicesOverview from "@/components/ServicesOverview";
import TransformSection from "@/components/TransformSection";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Quote } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <ServicesOverview />
      <TransformSection />
      
      {/* Case Study Spotlight */}
      <section className="py-24 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              See how we've helped businesses transform their operations with AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">40% Increase in Conversion Rate</CardTitle>
                <CardDescription className="text-primary font-medium">Sallora</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground">
                  Our AI personalization engine transformed their e-commerce experience, leading to unprecedented engagement and sales.
                </p>
                <div className="flex items-center space-x-2">
                  <Quote className="h-4 w-4 text-primary" />
                  <p className="text-sm italic text-muted-foreground">
                    "Neuro 7's AI personalization engine transformed our business. We're seeing results we never thought possible."
                  </p>
                </div>
                <Link to="/case-studies#case-study-1">
                  <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 mt-4">
                    Read Full Story
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">70% Increase in Client Inquiries</CardTitle>
                <CardDescription className="text-primary font-medium">Turtle Arts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground">
                  We developed a visually stunning portfolio website with elegant animations and high-resolution galleries to attract high-end architectural clients.
                </p>
                <div className="flex items-center space-x-2">
                  <Quote className="h-4 w-4 text-primary" />
                  <p className="text-sm italic text-muted-foreground">
                    "The new website perfectly captures our design philosophy. It's not just a portfolio; it's an experience that has wowed our clients."
                  </p>
                </div>
                <Link to="/case-studies#case-study-3">
                  <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 mt-4">
                    Read Full Story
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link to="/case-studies">
              <Button variant="outline" size="lg" className="border-primary/30 text-foreground hover:bg-primary/10">
                View All Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-6">
            Ready to Activate Your AI Advantage?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join the ranks of forward-thinking businesses leveraging AI for unprecedented growth.
          </p>
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
            onClick={() => window.open('https://calendly.com/mohammedap-dev/30min', '_blank')}
          >
            Schedule Your Discovery Call
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
