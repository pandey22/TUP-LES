import { Code, Settings, Monitor, Shield, Zap } from "lucide-react";

const TechStackSection = () => {
const techStacks = [
  {
    icon: Settings,
    title: "EDA Tools",
    technologies: [
      "Cadence Virtuoso",
      "Mentor Calibre",
      "Pegasus",
      "Assura"
    ]
  },
  {
    icon: Code,
    title: "Verification Tools",
    technologies: [
      "Calibre xACT",
      "PVS",
      "EM/IR",
      "Antenna checks"
    ]
  },
  {
    icon: Monitor,
    title: "Processes & Nodes",
    technologies: [
      "FinFET (4nm–7nm)",
      "SOI",
      "CMOS",
      "Radiation-hardened flows"
    ]
  },
  {
    icon: Shield,
    title: "Design Standards",
    technologies: [
      "Full-custom analog/RF",
      "Mixed-signal",
      "DFM-compliant layouts"
    ]
  },
  {
    icon: Zap,
    title: "Automation",
    technologies: [
      "SKILL",
      "Python",
      "TCL for PCells",
      "Layout automation"
    ]
  }
];


  return (
    <section id="tech-stack" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Technology Stack & <span className="gradient-text">Tools</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {techStacks.map((stack, index) => {
              const IconComponent = stack.icon;
              return (
                <div 
                  key={index}
                  className="aerospace-card p-6 hover-lift slide-up text-center h-full"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  {/* Header */}
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold text-primary mb-2">{stack.title}</h3>
                  </div>

                  {/* Technologies List */}
                  <div className="space-y-3 text-sm">
                    {stack.technologies.map((tech, techIndex) => (
                      <div 
                        key={techIndex}
                        className="text-muted-foreground leading-relaxed"
                      >
                        {tech}
                      </div>
                    ))}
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

export default TechStackSection;