import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, TrendingUp, Shield } from "lucide-react";

const TransformSection = () => {
  const benefits = [
    {
      icon: Settings,
      title: "Automate & Optimize",
      description: "Transform manual processes into intelligent, self-improving systems that work around the clock.",
      stats: "Up to 80% reduction in manual tasks"
    },
    {
      icon: TrendingUp,
      title: "Predict & Personalize", 
      description: "Harness the power of predictive analytics to anticipate customer needs and market trends.",
      stats: "Average 35% increase in conversions"
    },
    {
      icon: Shield,
      title: "Secure & Scale",
      description: "Build robust, AI-protected infrastructure that grows seamlessly with your business demands.",
      stats: "99.9% uptime with advanced threat detection"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
            How Neuro 7 Transforms Your Business
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We don't just implement technology – we architect intelligent ecosystems that evolve with your vision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={benefit.title}
                className="group relative overflow-hidden bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 hover:transform hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <CardHeader className="relative z-10 text-center pb-6">
                  <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-6 group-hover:shadow-glow group-hover:scale-110 transition-all duration-500">
                    <Icon className="h-8 w-8 text-background" />
                  </div>
                  <CardTitle className="text-2xl font-bold font-heading text-foreground group-hover:text-primary transition-colors duration-300">
                    {benefit.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative z-10 text-center space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                  
                  <div className="pt-4 border-t border-border/50">
                    <p className="text-sm font-semibold text-primary">
                      {benefit.stats}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl transform -translate-y-1/2 animate-pulse"></div>
          <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
      </div>
    </section>
  );
};

export default TransformSection;