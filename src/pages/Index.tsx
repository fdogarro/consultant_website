import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  Brain, 
  TrendingUp, 
  Shield, 
  Zap,
  CheckCircle,
  Star,
  Users,
  Award
} from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const features = [
    {
      icon: Brain,
      title: "AI Strategy Development",
      description: "Comprehensive roadmaps tailored to your business objectives and industry requirements."
    },
    {
      icon: TrendingUp,
      title: "Machine Learning Solutions",
      description: "Custom ML models and algorithms designed to solve your specific challenges."
    },
    {
      icon: Shield,
      title: "Ethical AI Implementation",
      description: "Responsible AI deployment with governance frameworks and bias mitigation."
    },
    {
      icon: Zap,
      title: "Process Automation",
      description: "Streamline operations with intelligent automation and workflow optimization."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CTO, TechCorp",
      content: "Their AI strategy transformed our operations. We saw 40% efficiency gains within 6 months.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "VP Innovation, RetailPlus",
      content: "The machine learning models they built increased our prediction accuracy by 65%.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "CEO, FinanceFlow",
      content: "Professional, knowledgeable, and delivered exactly what they promised. Highly recommend.",
      rating: 5
    }
  ];

  const stats = [
    { label: "Client Success Rate", value: "98%" },
    { label: "Projects Delivered", value: "200+" },
    { label: "Industry Expertise", value: "15+ Years" },
    { label: "Team Members", value: "30+" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
           <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              Transform Your Business with
              <span className="block text-primary">Intelligent AI Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-8 leading-relaxed">
              We help organizations harness the power of artificial intelligence to drive growth, 
              improve efficiency, and stay competitive in the digital age.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/services">
                <Button size="lg" className="group text-lg px-8 py-6">
                  Explore Our Services
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Why Choose Our AI Expertise?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We combine deep technical knowledge with business acumen to deliver AI solutions that drive real results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border hover:border-primary/20">
                <CardHeader className="text-center">
                  <div className="p-4 bg-primary/10 rounded-lg w-fit mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <Award className="w-16 h-16 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Lead with AI Innovation?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join hundreds of forward-thinking companies that have transformed their operations with our AI solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="group text-lg px-8 py-6">
                Schedule Free Consultation
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
