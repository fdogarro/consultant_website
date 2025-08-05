import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Brain, 
  TrendingUp, 
  Database, 
  Zap, 
  Shield, 
  Users,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Brain,
      title: "AI Strategy Consulting",
      description: "Develop comprehensive AI strategies aligned with your business objectives and industry requirements.",
      features: ["Strategic roadmapping", "Technology assessment", "ROI analysis", "Implementation planning"]
    },
    {
      icon: TrendingUp,
      title: "Machine Learning Solutions",
      description: "Custom ML models and algorithms designed to solve your specific business challenges.",
      features: ["Predictive analytics", "Classification models", "Deep learning", "Model optimization"]
    },
    {
      icon: Database,
      title: "Data Analytics & Intelligence",
      description: "Transform raw data into actionable insights with advanced analytics and visualization.",
      features: ["Data visualization", "Business intelligence", "Real-time analytics", "Data warehousing"]
    },
    {
      icon: Zap,
      title: "Process Automation",
      description: "Streamline operations with intelligent automation solutions and workflow optimization.",
      features: ["RPA implementation", "Workflow automation", "Document processing", "Quality assurance"]
    },
    {
      icon: Shield,
      title: "AI Governance & Ethics",
      description: "Ensure responsible AI deployment with governance frameworks and ethical guidelines.",
      features: ["Compliance frameworks", "Bias detection", "Model explainability", "Risk assessment"]
    },
    {
      icon: Users,
      title: "Team Training & Support",
      description: "Empower your team with AI knowledge and skills through comprehensive training programs.",
      features: ["Executive workshops", "Technical training", "Change management", "Ongoing support"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Our <span className="text-primary">AI Services</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Comprehensive AI solutions tailored to transform your business operations and drive innovation.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border hover:border-primary/20">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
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
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's discuss how our AI solutions can drive growth and innovation for your organization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="group">
                Schedule Consultation
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;