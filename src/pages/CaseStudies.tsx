import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Users, DollarSign, IndianRupee } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const CaseStudies = () => {
  const caseStudies = [
    {
      id: 1,
      title: "E-Commerce Personalization Engine",
      client: "Sallora",
      industry: "E-Commerce",
      challenge: "Low conversion rates and high cart abandonment due to generic user experience.",
      solution: "Implemented AI-powered personalization engine with real-time behavior analysis and dynamic content optimization.",
      techStack: ["React", "Python", "TensorFlow", "AWS", "PostgreSQL", "WordPress", "Shopify"],
      results: [
        { metric: "Conversion Rate", value: "40%", icon: TrendingUp, description: "increase" },
        { metric: "Cart Abandonment", value: "25%", icon: Users, description: "reduction" },
        { metric: "Revenue", value: "₹ 100k", icon: IndianRupee, description: "additional annual" }
      ],
      testimonial: {
        quote: "Neuro 7's AI personalization engine transformed our business. We're seeing results we never thought possible.",
        author: "Shibin",
        title: "CEO, Sallora."
      },
      image: "/work image/salloraa.png"
    },
    {
      id: 2,
      title: "AI-Driven Digital Marketing Campaign",
      client: "Growthify Marketing",
      industry: "Digital Marketing",
      challenge: "Stagnant lead generation and low ROI on ad spend across multiple platforms.",
      solution: "Deployed an AI-powered ad campaign management system that optimized bidding strategies, targeted high-intent audiences, and automated A/B testing for creatives.",
      techStack: ["Google Ads API", "Meta Ads API", "Python", "Looker Studio", "HubSpot"],
      results: [
        { metric: "Lead Generation", value: "150%", icon: TrendingUp, description: "increase" },
        { metric: "Cost Per Acquisition", value: "40%", icon: DollarSign, description: "reduction" },
        { metric: "Ad Spend ROI", value: "3x", icon: Users, description: "improvement" }
      ],
      testimonial: {
        quote: "Neuro 7's AI approach to our campaigns gave us insights we never had before. Our ROI has skyrocketed.",
        author: "Jane Doe",
        title: "Marketing Director, Growthify"
      },
      image: "/work image/socialmedia.jpeg"
    },
    {
      id: 3,
      title: "Immersive Architectural Portfolio Website",
      client: "Turtle Arts",
      industry: "Architecture & Design",
      challenge: "Needed a visually stunning and high-performance website to showcase their portfolio and attract high-end clients.",
      solution: "Developed a bespoke, secure web platform with a custom CMS, high-resolution image galleries, and elegant animations, optimized for fast loading times.",
      techStack: ["React", "Wordpress", "Headless CMS", "Vercel", "WebP/AVIF"],
      results: [
        { metric: "Client Inquiries", value: "70%", icon: TrendingUp, description: "increase" },
        { metric: "Page Load Time", value: "<1.5s", icon: Users, description: "average" },
        { metric: "User Engagement", value: "50%", icon: DollarSign, description: "increase" }
      ],
      testimonial: {
        quote: "The new website perfectly captures our design philosophy. It's not just a portfolio; it's an experience that has wowed our clients.",
        author: "Shahul",
        title: "Founder, Turtle Arts"
      },
      image: "/work image/turtlearts.png"
      
    }
  ];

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
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <Badge variant="secondary" className="mb-4">
              Proven Results
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-foreground">
              Real Impact,{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Real Results
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Discover how forward-thinking companies have transformed their operations and achieved 
              measurable growth with our AI-powered solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {caseStudies.map((study, index) => (
              <div key={study.id} id={`case-study-${study.id}`} className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Content */}
                <div className={`space-y-8 ${index % 2 !== 0 ? 'lg:order-2' : ''}`}>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Badge variant="outline" className="border-primary/30">
                        {study.industry}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{study.client}</span>
                    </div>
                    <h2 className="text-3xl font-bold font-heading text-foreground">
                      {study.title}
                    </h2>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">The Challenge</h3>
                      <p className="text-muted-foreground">{study.challenge}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Our Solution</h3>
                      <p className="text-muted-foreground">{study.solution}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Technology Stack</h3>
                      <div className="flex flex-wrap gap-2">
                        {study.techStack.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {study.results.map((result, resultIndex) => {
                      const Icon = result.icon;
                      return (
                        <Card key={resultIndex} className="bg-gradient-to-br from-primary/5 to-secondary/5 border-border text-center">
                          <CardContent className="pt-6">
                            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-3">
                              <Icon className="h-5 w-5 text-background" />
                            </div>
                            <div className="text-2xl font-bold text-foreground mb-1">
                              {result.value}
                            </div>
                            <div className="text-sm text-muted-foreground mb-1">
                              {result.description}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {result.metric}
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>

                  {/* Testimonial */}
                  <Card className="bg-card/80 backdrop-blur-sm border-border">
                    <CardContent className="pt-6">
                      <blockquote className="text-lg text-muted-foreground italic mb-4">
                        "{study.testimonial.quote}"
                      </blockquote>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-background">
                            {study.testimonial.author.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">
                            {study.testimonial.author}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {study.testimonial.title}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Visual/Image Placeholder */}
                <div className={`${index % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  <Card className="group overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 border-border transition-all duration-300 hover:border-primary/30 hover:shadow-glow">
                    <img src={study.image} alt={`${study.title} case study`} className="aspect-video w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" />
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-6">
            Ready to Create Your Success Story?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join the ranks of innovative companies leveraging AI to drive unprecedented growth and efficiency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
              onClick={() => {
                window.location.href = '/contact#contact-form';
                setTimeout(() => {
                  const element = document.getElementById('contact-form');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
            >
              Start Your Transformation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;