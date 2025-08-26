import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Mail, Phone, MapPin, Clock, ArrowRight, MessageSquare } from "lucide-react";

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
       "service_bzx7ixr", 
        "template_asnio9g",  
        form.current,
        "JbpYQJfLpwUQCxmxu"    
      )
      .then(
        (result) => {
          console.log("Success:", result.text);
          toast({
            title: "Message Sent",
            description: "We'll get back to you within 24 hours.",
            variant: "default",
            className: "bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 text-foreground"
          });
          if (form.current) {
            form.current.reset();
          }
        },
        (error) => {
          console.log("Error:", error.text);
          toast({
            title: "Error",
            description: "Something went wrong, please try again.",
            variant: "default",
            className: "bg-card/80 backdrop-blur-sm border-destructive/50 text-destructive"
          });
        }
      );
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "info@neuro7.in",
      description: "Send us an email anytime",
      href: "mailto:info@neuro7.in"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 (730) 608-3233",
      description: "Mon-Sat 9AM-6PM IST",
      href: "tel:+917306083233"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Pandikkad,Kerala, India",
      description: "Remote-first with global reach"
    },
    {
      icon: Clock,
      title: "Response Time",
      value: "< 24 hours",
      description: "We respond to all inquiries quickly"
    }
  ];

  const meetingTypes = [
    
    {
      title: "Technical Deep Dive",
      duration: "30 minutes",
      description: "Detailed discussion of technical requirements and solutions",
      ideal: "CTOs, technical decision makers"
    },
    
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <Badge variant="secondary" className="mb-4">
              Get In Touch
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-foreground">
              Connect with{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Neuro 7
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Let's build something brilliant together. Reach out to discuss your AI vision 
              and discover how we can help you achieve extraordinary results.
            </p>
          </div>
        </div>
      </section>

      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="space-y-8">
              <div>
                <h2 id="start-conversation" className="text-3xl font-bold font-heading text-foreground mb-4 scroll-mt-24">
                  Start the Conversation
                </h2>
                <p className="text-lg text-muted-foreground">
                  Tell us about your project and how we can help bring your AI vision to life.
                </p>
              </div>

              <Card id="contact-form" className="bg-card/80 backdrop-blur-sm border-border scroll-mt-24">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Send us a message</CardTitle>
                  <CardDescription>
                    We'll get back to you within 24 hours with next steps.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* EmailJS Form */}
                  <form ref={form} onSubmit={sendEmail} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">
                          First Name *
                        </label>
                        <Input 
                          name="first_name"
                          placeholder="John"
                          className="bg-background border-border focus:border-primary"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">
                          Last Name *
                        </label>
                        <Input 
                          name="last_name"
                          placeholder="Smith"
                          className="bg-background border-border focus:border-primary"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        Company *
                      </label>
                      <Input 
                        name="company"
                        placeholder="Your Company"
                        className="bg-background border-border focus:border-primary"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        Email *
                      </label>
                      <Input 
                        name="email"
                        type="email"
                        placeholder="john@company.com"
                        className="bg-background border-border focus:border-primary"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        Phone *
                      </label>
                      <Input 
                        name="phone"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        className="bg-background border-border focus:border-primary"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        Project Description *
                      </label>
                      <Textarea 
                        name="message"
                        placeholder="Tell us about your project, goals, and how we can help..."
                        rows={5}
                        className="bg-background border-border focus:border-primary resize-none"
                        required
                      />
                    </div>

                    <div className="space-y-4">
                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        Send Message
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                      
                      <p className="text-xs text-muted-foreground text-center">
                        Your privacy is paramount. We will never share your information.
                      </p>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information & Meeting Types */}
            <div className="space-y-8">
              {/* Contact Information */}
              <div>
                <h3 className="text-2xl font-bold font-heading text-foreground mb-6">
                  Other Ways to Reach Us
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon;
                    const cardContent = (
                      <CardContent className="pt-6">
                        <div className="flex items-start space-x-3">
                          <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon className="h-5 w-5 text-background" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{info.title}</h4>
                            <p className="text-primary font-medium">{info.value}</p>
                            <p className="text-sm text-muted-foreground">{info.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    );

                    if (info.href) {
                      return (
                        <a href={info.href} key={index}>
                          <Card className="bg-card/80 backdrop-blur-sm border-border h-full hover:border-primary/50 transition-all duration-300">
                            {cardContent}
                          </Card>
                        </a>
                      );
                    }

                    return (
                      <Card key={index} className="bg-card/80 backdrop-blur-sm border-border h-full">
                        {cardContent}
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* Schedule Meeting */}
              <div>
                <h3 className="text-2xl font-bold font-heading text-foreground mb-6">
                  Schedule a Meeting
                </h3>
                <div className="space-y-4">
                  {meetingTypes.map((meeting, index) => (
                    <Card key={index} className="bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <h4 className="font-semibold text-foreground">{meeting.title}</h4>
                              <Badge variant="outline" className="border-primary/30">
                                {meeting.duration}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{meeting.description}</p>
                            <p className="text-xs text-primary font-medium">
                              Ideal for: {meeting.ideal}
                            </p>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="border-primary/30 text-primary hover:bg-primary/10"
                            onClick={() => window.open('https://calendly.com/mohammedap-dev/30min', '_blank')}
                          >
                            Book Now
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Quick CTA */}
              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-border">
                <CardContent className="pt-6 text-center">
                  <MessageSquare className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    Prefer to chat directly?
                  </h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Jump on a quick 15-minute intro call to see if we're a good fit.
                  </p>
                  <Button 
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    onClick={() => window.open("https://wa.me/918943737227?text=Hi%20I%20want%20to%20schedule%20a%20chat", "_blank")}
                  >
                    Schedule Quick Chat
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-subtle">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              {
                question: "How long does a typical AI project take?",
                answer: "Project timelines vary based on complexity, but most custom AI solutions take 3-6 months from discovery to deployment."
              },
              {
                question: "Do you work with companies of all sizes?",
                answer: "Yes, we work with startups, mid-market companies, and enterprises. Our solutions scale with your business needs."
              },
              {
                question: "What industries do you specialize in?",
                answer: "We have experience across many industries including healthcare, finance, retail, manufacturing, and technology."
              },
              {
                question: "Do you provide ongoing support after project completion?",
                answer: "Absolutely. We offer comprehensive support packages including monitoring, optimization, and feature enhancements."
              }
            ].map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={index} className="bg-card/80 backdrop-blur-sm border border-border rounded-lg px-6">
                <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground pt-2 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
};

export default Contact;
