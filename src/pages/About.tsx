import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Brain, Users, Target, Zap, ArrowRight, Eye, Award, Briefcase, Handshake, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const values = [
    {
      icon: Brain,
      title: "Precision",
      description: "Every solution is engineered with meticulous attention to detail and scientific rigor."
    },
    {
      icon: Users,
      title: "Connection", 
      description: "We believe in building deep partnerships that drive mutual success and innovation."
    },
    {
      icon: Target,
      title: "Results",
      description: "Our focus is always on delivering measurable impact and ROI for our clients."
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We stay at the forefront of AI technology to bring you tomorrow's solutions today."
    }
  ];

  const team = [
    {
      name: "Muhammed Nifal C H",
      role: "Co-Founder & CEO",
      expertise: "Software Engineer, AI Engineer",
      image: "/founder pic/nifal.png",
      linkedin: "https://www.linkedin.com/in/muhammed-nifal-c-h/"
    },
    {
      name: "Mohammed Nifli A P",
      role: "Co-Founder & CTO",
      expertise: "Full-Stack Development, Cloud Architecture",
      image: "/founder pic/nifli.jpeg",
      linkedin: "https://www.linkedin.com/in/mohammed-nifli-b31872292/"
    },
    {
      name: "Mohamemd Minhaj C K",
      role: "Co-Founder & COO",
      expertise: "AI Engineer, Cyber Security ",
      image: "/founder pic/minhaj.jpg",
      linkedin: "https://www.linkedin.com/in/mohammed-minhaj-ck9048/?miniProfileUrn=urn%3Ali%3Afs_miniProfile%3AACoAAEEJGdIBAGtI6XTbhaN1WuznZC0qoQCiStA"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <Badge variant="secondary" className="mb-4">
              About Neuro 7
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-foreground">
              The Architects of Your{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Intelligent Future
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              We are Neuro 7, where the precision of neural networks meets the wisdom of seasoned partners. 
              Our name signifies our deep connection to intelligence and our complete, seven-day commitment 
              to robust, holistic solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gradient-subtle">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {/* Mission */}
              <div className="space-y-4 text-center md:text-left">
                <div className="inline-flex items-center gap-3">
                  <Target className="h-7 w-7 text-primary" />
                  <h2 className="text-2xl font-bold font-heading text-foreground">Our Mission</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  To make the immense power of artificial intelligence accessible, understandable, and transformative for businesses of all sizes. We engineer a clear path to success, turning complex AI capabilities into practical solutions that drive real growth.
                </p>
              </div>

              {/* Vision */}
              <div className="space-y-4 text-center md:text-left md:border-l md:border-border/50 md:pl-12">
                <div className="inline-flex items-center gap-3">
                  <Eye className="h-7 w-7 text-primary" />
                  <h2 className="text-2xl font-bold font-heading text-foreground">Our Vision</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  A world where every business, regardless of size or industry, can harness the full potential of artificial intelligence to innovate, compete, and thrive in an increasingly intelligent economy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              These principles guide every decision we make and every solution we build.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="group bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 text-center">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-glow group-hover:scale-110 transition-all duration-300">
                      <Icon className="h-8 w-8 text-background" />
                    </div>
                    <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors duration-300">
                      {value.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Meet Our Leadership
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Industry veterans and AI pioneers who bring decades of experience to every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <Card key={member.name} className="group overflow-hidden text-center bg-card/80 backdrop-blur-sm border-border transition-all duration-300 hover:border-primary/50 hover:shadow-glow hover:-translate-y-2">
                <CardContent className="p-0">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={`Photo of ${member.name}`} 
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-in-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
                    <p className="text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-sm text-muted-foreground mb-4 h-10">
                      {member.expertise}
                    </p>
                    <div className="flex justify-center space-x-4">
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                        <Linkedin className="h-5 w-5" />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Neuro 7 */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Why Forward-Thinking Leaders Choose Neuro 7
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Proven Expertise",
                description: "Our team combines academic excellence with real-world experience from leading tech companies."
              },
              {
                icon: Briefcase,
                title: "Business-First Approach",
                description: "We focus on ROI and measurable outcomes, not just impressive technology demos."
              },
              {
                icon: Handshake,
                title: "End-to-End Partnership",
                description: "From strategy to implementation to ongoing optimization, we're with you every step."
              }
            ].map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="group bg-card/80 backdrop-blur-sm border-border text-center p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-glow">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-8 w-8 text-background" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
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
            Ready to Partner with the AI Experts?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's discuss how our expertise can accelerate your journey into the intelligent future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
              onClick={() => window.open('https://calendly.com/mohammedap-dev/30min', '_blank')}
            >
              Schedule a Meeting
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Link to="/portfolio">
              <Button variant="outline" size="lg" className="border-primary/30 text-foreground hover:bg-primary/10">
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;