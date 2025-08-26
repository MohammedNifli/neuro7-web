import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const portfolioItems = [
  {
    title: "Sallora E-commerce",
    category: "Web Development",
    image: "/work image/salloraa.png",
  },
  {
    title: "Turtle Arts Portfolio",
    category: "Web Design & Development",
    image: "/work image/turtlearts.png",
  },
  {
    title: "Growthify Marketing",
    category: "AI & Digital Marketing",
    image: "/work image/socialmedia.jpeg",
  },
  {
    title: "VG Mark",
    category: "Web Design & Development",
    image: "/work image/vgmark.png",
  },
  {
    title: "Ellora Ecommerce",
    category: "Web Design & Development",
    image: "/work image/ellora.png",
  },
  {
    title: "True Migrate",
    category: "Web Development",
    image: "/work image/truemigrate.png",
  },
];

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <Badge variant="secondary" className="mb-4">
              Our Work
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-foreground">
              Crafting the Future,{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Today
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore a selection of our projects where we've partnered with clients to build intelligent, high-impact solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <Card key={index} className="group overflow-hidden h-full border-border/50 transition-all duration-300 hover:border-primary/50 hover:shadow-glow">
                <div className="relative overflow-hidden aspect-video">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <CardContent className="p-6">
                  <p className="text-sm text-primary font-medium mb-1">{item.category}</p>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-6">
            Inspired by Our Work?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's discuss how we can bring your vision to life with an intelligent, high-impact solution.
          </p>
          <Link to="/contact">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
            >
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;