import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Award, 
  Globe, 
  Target,
  ArrowRight,
} from "lucide-react";
import { Link} from "react-router-dom";
const About = () => {
  const stats = [
    { label: "Projects Completed", value: "200+", icon: Target },
    { label: "Years of Experience", value: "15+", icon: Award },
    { label: "Global Clients", value: "50+", icon: Globe },
    { label: "Team Members", value: "30+", icon: Users },
  ];

  const team = [
    {
      name: "Sarah Chen",
      role: "CEO & AI Strategist",
      bio: "Former VP of AI at Tech Giants, PhD in Computer Science from Stanford.",
      image: "photo-1494790108755-2616b612b786"
    },
    {
      name: "Michael Rodriguez",
      role: "CTO & ML Engineer",
      bio: "10+ years in machine learning, former Google AI researcher.",
      image: "photo-1472099645785-5658abf4ff4e"
    },
    {
      name: "Emily Watson",
      role: "Head of Data Science",
      bio: "Expert in statistical analysis and predictive modeling.",
      image: "photo-1438761681033-6461ffad8d80"
    },
    {
      name: "David Kim",
      role: "AI Solutions Architect",
      bio: "Specializes in enterprise AI implementations and system design.",
      image: "photo-1507003211169-0a1dd7228f2d"
    }
  ];

  const values = [
    {
      title: "Innovation First",
      description: "We stay at the forefront of AI technology to deliver cutting-edge solutions."
    },
    {
      title: "Ethical AI",
      description: "We prioritize responsible AI development with transparency and fairness."
    },
    {
      title: "Client Success",
      description: "Your success is our success. We're committed to delivering measurable results."
    },
    {
      title: "Continuous Learning",
      description: "We invest in ongoing education to maintain our expertise in rapidly evolving AI."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              About <span className="text-primary">Our Story</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're a team of AI experts passionate about helping businesses harness the power of artificial intelligence to drive growth and innovation.
            </p>
          </div>

        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            Our Mission
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            To democratize AI technology and make it accessible to businesses of all sizes. We believe that every organization should have the opportunity to leverage AI to improve their operations, enhance customer experiences, and drive sustainable growth.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-left">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's discuss how we can help transform your business with AI.
          </p>
          <Link to="/contact">
          <Button size="lg" className="group">
            Get in Touch
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;