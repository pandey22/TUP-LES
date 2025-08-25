import { useState } from "react";
import { Building, Rocket, Shield, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const ProjectsSection = () => {
const projects = [
  {
    icon: Plane,
    client: "Lockheed Martin",
    project: "Analog Mixed-Signal Layout for Radar Systems",
    description: "Delivered complex analog and mixed-signal layouts for next-generation radar systems.",
    fullDetails: {
      problem: "Lockheed Martin required aerospace-grade mixed-signal layouts with strict reliability and matching requirements for radar systems operating under extreme conditions.",
      solution: "Developed precision layouts for analog front-end circuits, optimized for matching and noise performance. Applied DFM strategies for harsh aerospace environments. Conducted full LVS/DRC and parasitic extraction for certification readiness.",
      impact: "Enabled robust radar performance and compliance with aerospace reliability standards.",
      tools: "Cadence Virtuoso, Mentor Calibre, SKILL-based automation"
    }
  },
  {
    icon: Shield,
    client: "Boeing",
    project: "High-Speed RF Layout for Avionics Communication",
    description: "Designed RF layouts ensuring low-loss, high-frequency performance for avionics applications.",
    fullDetails: {
      problem: "Boeing needed RF layouts for high-speed communication modules with minimal signal loss and electromagnetic interference.",
      solution: "Created optimized RF signal paths, implemented shielding structures, and ensured impedance control through precise routing. Verified performance through post-layout simulations and sign-off checks.",
      impact: "Delivered layouts that improved avionics communication reliability in mission-critical scenarios.",
      tools: "Cadence Virtuoso, PVS, Calibre xRC, Python automation scripts"
    }
  },
  {
    icon: Shield,
    client: "Raytheon",
    project: "Multi-Technology RF Layout for Defense Systems",
    description: "Delivered high-density RF and analog layouts integrated across multiple process nodes.",
    fullDetails: {
      problem: "Raytheon required integration of RF front-end and mixed-signal modules across multiple technology nodes for defense-grade SoCs.",
      solution: "Performed hierarchical layout planning, applied advanced matching techniques, and ensured full compliance with LVS/DRC across all nodes. Automated repetitive tasks using SKILL for faster turnaround.",
      impact: "Achieved reliable, multi-node integration for high-performance defense applications.",
      tools: "Cadence Virtuoso, Mentor Calibre, Assura, SKILL scripting"
    }
  },
  {
    icon: Rocket,
    client: "SpaceX",
    project: "High-Density Custom Layout for Satellite Systems",
    description: "Developed layouts optimized for power efficiency and signal integrity in space environments.",
    fullDetails: {
      problem: "SpaceX needed custom layouts for satellite payload electronics with strict constraints on power and signal integrity under radiation conditions.",
      solution: "Designed compact layouts with low-power techniques, implemented guard rings and shielding for radiation tolerance, and validated through EM/IR analysis and sign-off verification.",
      impact: "Supported successful satellite launches with robust electronic systems meeting mission profiles.",
      tools: "Cadence Virtuoso, Mentor Calibre, xACT, advanced PCell automation"
    }
  }
];


  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Case Studies & <span className="gradient-text">Outcomes Delivered</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <div key={index} className="aerospace-card p-8 hover-lift slide-up">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-primary mb-2">{project.client}</h3>
                      <h4 className="text-lg font-semibold mb-3">{project.project}</h4>
                      <p className="text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                            Read Full Case Study
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-2xl font-bold gradient-text">
                              {project.client} - {project.project}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-6 mt-6">
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Problem</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.problem}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Solution</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.solution}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Impact</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.impact}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Tools & Technologies</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.tools}</p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;