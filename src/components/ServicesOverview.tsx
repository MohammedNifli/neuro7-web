import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Code, Globe, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ServicesOverview = () => {
  const services = [
    {
      icon: Brain,
      title: "AI Solutions",
      description: "Custom AI agents Can transform your business processes and decision-making.",
      href: "/ai-solutions",
      gradient: "from-primary/20 to-secondary/20"
    },
    {
      icon: Globe,
      title: "Web Development",
      description: "Building intelligent, AI-ready platforms for the modern user with cutting-edge technology.",
      href: "/services#web-development",
      gradient: "from-secondary/20 to-primary/20"
    },
    {
      icon: Code,
      title: "Software Development",
      description: "Intelligent software solutions that integrate seamlessly with AI and scale with your business.",
      href: "/services#software-development",
      gradient: "from-primary/20 to-secondary/20"
    },
    {
      icon: Shield,
      title: "Cybersecurity Audit",
      description: "Advanced security auditing and threat detection to protect your digital assets.",
      href: "/services#cybersecurity",
      gradient: "from-secondary/20 to-primary/20"
    }
  ];

  return (
    <section className="py-24 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            Our AI-First Approach
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We don't just build software – we engineer intelligent solutions that learn, adapt, and grow with your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={service.title} 
                className="group relative overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                <CardHeader className="relative z-10">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:shadow-glow transition-all duration-300">
                    <Icon className="h-6 w-6 text-background" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative z-10">
                  <CardDescription className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </CardDescription>
                  
                  <Link to={service.href}>
                    <Button 
                      variant="ghost" 
                      className="text-primary hover:text-primary-foreground hover:bg-primary transition-all duration-300 p-0 h-auto font-medium"
                    >
                      Learn More →
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <Link to="/services">
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300"
            >
              View All Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;