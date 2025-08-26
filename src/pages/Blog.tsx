import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, User } from "lucide-react";

const Blog = () => {
  const featuredPost = {
    title: "The Future of AI in Business: 7 Trends Shaping 2024",
    excerpt: "Discover the emerging AI trends that forward-thinking businesses are leveraging to gain competitive advantages in 2024 and beyond.",
    author: "Dr. Sarah Chen",
    date: "December 15, 2024",
    readTime: "8 min read",
    category: "AI Trends",
    featured: true
  };

  const blogPosts = [
    {
      title: "Building Your First AI Agent: A Complete Guide",
      excerpt: "Learn how to design, develop, and deploy custom AI agents that can transform your business processes.",
      author: "Michael Rodriguez",
      date: "December 12, 2024",
      readTime: "12 min read",
      category: "Technical Guide"
    },
    {
      title: "ROI of AI Implementation: What to Expect",
      excerpt: "Real data on AI return on investment from our client projects and industry benchmarks.",
      author: "Dr. Aisha Patel",
      date: "December 10, 2024", 
      readTime: "6 min read",
      category: "Business Strategy"
    },
    {
      title: "AI Security Best Practices for Enterprise",
      excerpt: "Essential security considerations when implementing AI solutions in enterprise environments.",
      author: "James Kim",
      date: "December 8, 2024",
      readTime: "10 min read",
      category: "Cybersecurity"
    },
    {
      title: "Machine Learning vs. Traditional Analytics",
      excerpt: "When to choose ML over traditional methods and how to make the right decision for your business.",
      author: "Dr. Sarah Chen",
      date: "December 5, 2024",
      readTime: "7 min read",
      category: "Data Science"
    },
    {
      title: "Preparing Your Data for AI Success",
      excerpt: "The critical steps to ensure your data is ready for AI implementation and maximum effectiveness.",
      author: "Dr. Aisha Patel",
      date: "December 3, 2024",
      readTime: "9 min read",
      category: "Data Preparation"
    },
    {
      title: "The Ethics of AI in Business Decisions",
      excerpt: "Navigating the ethical considerations of AI implementation while maintaining competitive advantage.",
      author: "Dr. Sarah Chen",
      date: "December 1, 2024",
      readTime: "8 min read",
      category: "AI Ethics"
    }
  ];

  const categories = ["All", "AI Trends", "Technical Guide", "Business Strategy", "Cybersecurity", "Data Science"];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <Badge variant="secondary" className="mb-4">
              Insights & Knowledge
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-foreground">
              AI Insights &{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Expert Guidance
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Stay ahead of the curve with expert insights, practical guides, and the latest developments 
              in artificial intelligence and intelligent business solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Badge variant="default" className="bg-primary text-primary-foreground">
              Featured Article
            </Badge>
          </div>
          
          <Card className="bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <CardHeader className="space-y-6">
                <div className="space-y-2">
                  <Badge variant="outline" className="border-primary/30">
                    {featuredPost.category}
                  </Badge>
                  <CardTitle className="text-3xl font-bold font-heading text-foreground leading-tight">
                    {featuredPost.title}
                  </CardTitle>
                  <CardDescription className="text-lg text-muted-foreground">
                    {featuredPost.excerpt}
                  </CardDescription>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground w-fit">
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardHeader>
              
              <CardContent className="flex items-center justify-center p-8">
                <div className="aspect-video w-full bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto">
                      <ArrowRight className="h-8 w-8 text-background" />
                    </div>
                    <p className="text-sm text-muted-foreground">Featured Article</p>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className={category === "All" ? "bg-primary text-primary-foreground" : "border-primary/30 text-foreground hover:bg-primary/10"}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card key={index} className="group bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:transform hover:-translate-y-2">
                <CardHeader className="space-y-4">
                  <div className="aspect-video bg-gradient-to-br from-muted/30 to-muted/10 rounded-lg flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto">
                        <ArrowRight className="h-6 w-6 text-background" />
                      </div>
                      <p className="text-xs text-muted-foreground">Article Image</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Badge variant="outline" className="border-primary/30">
                      {post.category}
                    </Badge>
                    <CardTitle className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300 leading-tight">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {post.excerpt}
                    </CardDescription>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary-foreground hover:bg-primary p-0 h-auto">
                      Read More →
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Button variant="outline" size="lg" className="border-primary/30 text-foreground hover:bg-primary/10">
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-24 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-6">
            Stay Ahead of the AI Curve
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Get the latest AI insights, industry trends, and expert guidance delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Subscribe
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            No spam. Unsubscribe at any time.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Blog;