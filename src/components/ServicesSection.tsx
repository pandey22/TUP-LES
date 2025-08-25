import { Users, Settings, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What <span className="gradient-text">We Do</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
  {/* On-Demand Layout Engineers */}
  <div className="aerospace-card p-8 hover-lift slide-up">
    <div className="flex items-center mb-6">
      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
        <Users className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-2xl font-bold">On-Demand Layout Engineers</h3>
    </div>
    
    <div className="bg-muted p-6 rounded-lg mb-6">
      <p className="text-foreground leading-relaxed">
        Quickly scale your team with layout experts experienced in aerospace-grade designs.
      </p>
    </div>
    <br />
    <div className="space-y-3">
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">Full-custom analog and RF layout using advanced EDA tools</span>
      </div>
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">Physical design for mixed-signal integration in avionics systems</span>
      </div>
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">Layout optimization for low power and high performance in harsh environments</span>
      </div>
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">Sign-off verification including LVS, DRC, and EM/IR checks</span>
      </div>
    </div>
  </div>

  {/* End-to-End Physical Design Services */}
  <div className="aerospace-card p-8 hover-lift slide-up">
    <div className="flex items-center mb-6">
      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
        <Settings className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-2xl font-bold">End-to-End Physical Design Services</h3>
    </div>
    
    <div className="bg-muted p-6 rounded-lg mb-6">
      <p className="text-foreground leading-relaxed">
        Comprehensive layout services for aerospace and defense-grade ICs.
      </p>
    </div>
    <br />
    <div className="space-y-3">
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">Complete floorplanning and hierarchical layout for large SoCs</span>
      </div>
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">Advanced analog and RF cell layout for radar and satellite systems</span>
      </div>
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">Physical verification and tape-out preparation with aerospace standards</span>
      </div>
      <div className="flex items-center">
        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
        <span className="text-muted-foreground">Custom PCell creation for analog/RF libraries and process automation</span>
      </div>
    </div>
  

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;