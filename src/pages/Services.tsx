import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Globe, Code, Shield, ArrowRight, CheckCircle, Zap, Brain, Megaphone, Bot,
  Atom, Type, Database, Cloud, Container, Server, Search, Activity, ShoppingCart, Lock, Cpu
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const Services = () => {
  const services = [
    {
      id: "ai-agents",
      icon: Bot,
      title: "Custom AI Agents",
      subtitle: "Intelligent automation that learns and adapts",
      description: "We design and build bespoke AI agents that automate complex workflows, handle customer interactions, and provide intelligent data analysis, freeing up your team to focus on high-value tasks.",
      features: [
        "24/7 customer service automation",
        "Internal process optimization",
        "Intelligent task routing & delegation",
        "Continuous learning from interactions",
        "Multi-channel integration (web, mobile, social)",
        "API integration with existing systems"
      ],
      techStack: ["Python", "LangChain", "OpenAI API", "Dialogflow", "Rasa", "Node.js"],
      caseStudy: {
        client: "Support Solutions Inc.",
        result: "Reduced customer support tickets by 60% with an AI agent"
      }
    },
    {
      id: "web-development",
      icon: Globe,
      title: "Web Development",
      subtitle: "Intelligent websites that learn and adapt",
      description: "We build modern web platforms enhanced with AI capabilities that create personalized user experiences and optimize performance automatically.",
      features: [
        "AI-driven personalization engines",
        "Intelligent chatbots and support systems", 
        "Automated A/B testing and optimization",
        "Smart content management",
        "Predictive user journey mapping",
        "Advanced analytics and insights"
      ],
      techStack: ["React", "Next.js", "TypeScript", "TensorFlow.js", "Python", "Node.js", "WordPress", "Shopify"],
      caseStudy: {
        client: "E-commerce Platform",
        result: "40% increase in conversion rates through AI personalization"
      }
    },
    {
      id: "software-development",
      icon: Code,
      title: "Intelligent Software Development",
      subtitle: "Software that thinks, learns, and evolves",
      description: "Custom software solutions that integrate machine learning models and AI automation to create scalable, data-driven applications.",
      features: [
        "ML model integration and deployment",
        "Smart automation workflows",
        "Real-time data processing",
        "Intelligent decision engines",
        "Scalable cloud architecture",
        "API-first development"
      ],
      techStack: ["Python", "React", "PostgreSQL", "AWS", "Docker", "Kubernetes"],
      caseStudy: {
        client: "FinTech Startup",
        result: "Reduced processing time by 75% with intelligent automation"
      }
    },
    {
      id: "digital-marketing",
      icon: Megaphone,
      title: "AI-Powered Digital Marketing",
      subtitle: "Data-driven strategies that convert",
      description: "We leverage AI to create hyper-targeted marketing campaigns, optimize ad spend in real-time, and deliver personalized content that resonates with your audience.",
      features: [
        "Predictive audience segmentation",
        "Automated ad campaign management",
        "AI-powered SEO and content strategy",
        "Personalized email marketing funnels",
        "Social media engagement analysis",
        "Conversion rate optimization (CRO)"
      ],
      techStack: ["Google Analytics", "HubSpot", "SEMrush", "Meta Ads API", "Google Ads API", "Klaviyo"],
      caseStudy: {
        client: "Growthify Marketing",
        result: "Achieved a 3x increase in ROI on ad spend"
      }
    },
    {
      id: "cybersecurity",
      icon: Shield,
      title: "AI-Driven Cybersecurity Auditing",
      subtitle: "Proactive threat detection and prevention",
      description: "Advanced security auditing using AI to detect threats faster than traditional methods and perform predictive vulnerability analysis.",
      features: [
        "AI-powered threat detection",
        "Predictive vulnerability analysis",
        "Automated security monitoring",
        "Intelligent incident response",
        "Compliance automation",
        "Security risk assessment"
      ],
      techStack: ["Python", "TensorFlow", "Elasticsearch", "Splunk", "AWS Security", "Azure Sentinel"],
      caseStudy: {
        client: "Healthcare Provider",
        result: "Reduced security incidents by 85% with proactive AI monitoring"
      }
    }
  ];

  // Mapping for technology names to Lucide icons
  const techIcons = {
    "React": Atom,
    "Next.js": ArrowRight, // Generic, no specific Next.js icon in Lucide
    "TypeScript": Type,
    "TensorFlow.js": Cpu,
    "Python": Code, // Generic
    "Node.js": Code, // Generic
    "PostgreSQL": Database,
    "AWS": Cloud,
    "Docker": Container,
    "Kubernetes": Server,
    "Elasticsearch": Search,
    "Splunk": Activity,
    "Azure Sentinel": Lock,
    "WordPress": Globe, // Generic
    "Shopify": ShoppingCart,
  };

  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1); // Remove '#' from the hash
      const element = document.getElementById(id);
      if (element) {
        // Use a small timeout to ensure the DOM has fully rendered before scrolling
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location.hash]); // Re-run this effect whenever the URL hash changes

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <Badge variant="secondary" className="mb-4">
              AI-Enhanced Services
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-foreground">
              Services That{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Drive Growth
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We engineer intelligent web platforms, software, and security solutions that are not just built for today, 
              but designed to evolve for tomorrow.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              
              return (
                <Card id={service.id} key={service.title} className="scroll-mt-24 overflow-hidden bg-card/80 backdrop-blur-sm border-border transition-all duration-300 hover:border-primary/30 hover:shadow-glow">
                  <CardHeader className="bg-muted/30 p-6">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 text-background" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl font-bold font-heading text-foreground">{service.title}</CardTitle>
                          <CardDescription className="text-primary font-medium">{service.subtitle}</CardDescription>
                        </div>
                      </div>
                  </CardHeader>
                  <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <p className="text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-3">Technology Stack</h3>
                        <div className="flex flex-wrap gap-2">
                          {service.techStack.map((tech, techIndex) => (
                              <Badge key={techIndex} variant="secondary">
                                {tech}
                              </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Key Features</h3>
                      <ul className="space-y-2">
                          {service.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-center space-x-3">
                              <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Our AI-Enhanced Services */}
      <section className="py-24 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Why Choose AI-Enhanced Services?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Traditional development builds what you need today. We build intelligent solutions that evolve with your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Future-Proof Architecture",
                description: "Built to adapt and scale with emerging technologies and changing business needs."
              },
              {
                icon: Brain,
                title: "Data-Driven Insights", 
                description: "Every solution generates actionable insights to help you make better business decisions."
              },
              {
                icon: Shield,
                title: "Continuous Improvement",
                description: "AI-powered optimization means your systems get smarter and more efficient over time."
              }
            ].map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="bg-card/80 backdrop-blur-sm border-border text-center p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-glow">
                  <CardContent className="pt-0">
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                      <Icon className="h-6 w-6 text-background" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </CardContent>
              </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-6">
            Ready to Enhance Your Technology Stack?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's discuss how our AI-enhanced services can transform your digital presence and operational efficiency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
              onClick={() => window.open('https://calendly.com/mohammedap-dev/30min', '_blank')}
            >
              Schedule Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Link to="/portfolio">
              <Button variant="outline" size="lg" className="border-primary/30 text-foreground hover:bg-primary/10">
                View Our Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;