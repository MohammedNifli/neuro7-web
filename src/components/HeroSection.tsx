import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Zap, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import ParticleNetwork from "../../ParticleNetwork";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/20 to-background overflow-hidden">
      {/* Background Neural Network Animation */}
      <ParticleNetwork />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Main Headline */}
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-10 duration-700 ease-out fill-mode-both">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-foreground leading-tight">
              Activate Your{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                AI Advantage
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Neuro 7 crafts bespoke AI agents, intelligent software, and secure web platforms that automate processes, unlock insights, and drive unparalleled growth.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-10 duration-700 ease-out delay-200 fill-mode-both">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow transition-all duration-300 hover:scale-105"
              onClick={() => window.open('https://calendly.com/mohammedap-dev/30min', '_blank')}
            >
              Schedule Your Call
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Link to="/case-studies">
              <Button
                variant="outline"
                size="lg"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300"
              >
                View Case Studies
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="hidden pt-12 animate-in fade-in slide-in-from-bottom-10 duration-700 ease-out delay-400 fill-mode-both md:block">
            <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-sm text-foreground/80">
              <div className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" />
                <span className="font-medium">Custom AI Agents</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                <span className="font-medium">Intelligent Software</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="font-medium">Secure Web Platforms</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-in fade-in duration-1000 delay-1000 fill-mode-both">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/20">
          <div className="w-1 h-1 bg-muted-foreground/50 rounded-full mx-auto mt-2 animate-[bounce_1.5s_infinite]"></div>
        </div>
      </div> */}
    </section>
  );
};

export default HeroSection;