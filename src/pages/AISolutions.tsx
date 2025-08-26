import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, Bot, MessageSquare, BarChart, ArrowRight, CheckCircle } from "lucide-react";

const AISolutions = () => {
  const solutions = [
    {
      id: "agents",
      title: "Custom AI Agents",
      icon: Bot,
      description: "Intelligent automation that learns and adapts to your business processes.",
      features: [
        "24/7 customer service automation",
        "Internal process optimization",
        "Intelligent task routing",
        "Continuous learning capabilities",
        "Multi-channel integration"
      ],
      useCases: [
        "Customer support chatbots",
        "Sales qualification agents", 
        "Document processing automation",
        "Quality assurance monitoring"
      ]
    },
    {
      id: "ml",
      title: "Machine Learning & Predictive Analytics",
      icon: BarChart,
      description: "Advanced analytics that forecast trends and uncover hidden insights.",
      features: [
        "Predictive modeling",
        "Customer behavior analysis",
        "Demand forecasting",
        "Risk assessment",
        "Real-time recommendations"
      ],
      useCases: [
        "Sales forecasting",
        "Customer churn prediction",
        "Inventory optimization",
        "Fraud detection"
      ]
    },
    {
      id: "nlp",
      title: "Natural Language Processing",
      icon: MessageSquare,
      description: "Advanced language understanding for document processing and communication.",
      features: [
        "Sentiment analysis",
        "Document classification",
        "Language translation",
        "Content generation",
        "Voice recognition"
      ],
      useCases: [
        "Automated content moderation",
        "Legal document analysis",
        "Customer feedback analysis",
        "Multi-language support"
      ]
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Strategy",
      description: "We analyze your business needs and identify AI opportunities."
    },
    {
      step: "02", 
      title: "Data Preparation",
      description: "Clean, structure, and optimize your data for AI model training."
    },
    {
      step: "03",
      title: "Model Development", 
      description: "Build and train custom AI models tailored to your requirements."
    },
    {
      step: "04",
      title: "Secure Deployment",
      description: "Deploy solutions with enterprise-grade security and scalability."
    },
    {
      step: "05",
      title: "Ongoing Optimization",
      description: "Continuous monitoring and improvement for maximum performance."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-foreground">
              The Intelligence Behind Your{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Success
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We engineer practical, ROI-focused AI solutions that transform how your business operates, 
              learns, and grows in an intelligent world.
            </p>
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
              onClick={() => window.open('https://calendly.com/mohammedap-dev/30min', '_blank')}
            >
              Start Your Free AI Assessment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* AI Solutions Tabs */}
      <section className="py-24 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Our Core AI Offerings
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Three pillars of artificial intelligence that power modern business transformation.
            </p>
          </div>

          <Tabs defaultValue="agents" className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-12 bg-muted/50">
              {solutions.map((solution) => {
                const Icon = solution.icon;
                return (
                  <TabsTrigger 
                    key={solution.id} 
                    value={solution.id}
                    className="flex items-center space-x-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    <Icon className="h-5 w-5" />
                    <span className="hidden sm:inline">{solution.title}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {solutions.map((solution) => {
              const Icon = solution.icon;
              return (
                <TabsContent key={solution.id} value={solution.id} className="space-y-8">
                  <Card className="bg-card/80 backdrop-blur-sm border-border">
                    <CardHeader>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                          <Icon className="h-6 w-6 text-background" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl text-foreground">{solution.title}</CardTitle>
                          <CardDescription className="text-lg">{solution.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <h4 className="text-lg font-semibold text-foreground mb-4">Key Features</h4>
                          <ul className="space-y-2">
                            {solution.features.map((feature, index) => (
                              <li key={index} className="flex items-center space-x-2">
                                <CheckCircle className="h-5 w-5 text-primary" />
                                <span className="text-muted-foreground">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="text-lg font-semibold text-foreground mb-4">Use Cases</h4>
                          <ul className="space-y-2">
                            {solution.useCases.map((useCase, index) => (
                              <li key={index} className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-secondary rounded-full" />
                                <span className="text-muted-foreground">{useCase}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Our Proven Process
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A methodical, reliable approach that ensures your AI solution delivers measurable results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <div key={step.step} className="relative">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow">
                    <span className="text-lg font-bold text-background">{step.step}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
                
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary to-secondary opacity-30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-6">
            Ready to Unlock Your AI Potential?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's discuss how our AI solutions can transform your business operations and drive growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
              onClick={() => window.open('https://calendly.com/mohammedap-dev/30min', '_blank')}
            >
              Book a Free AI Strategy Call
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="border-primary/30 text-foreground hover:bg-primary/10">
              View Case Studies
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AISolutions;