import { Plane, Cpu, Rocket, Navigation, Shield, Zap, Server, Radar, Settings, Layers } from "lucide-react";

const ExpertiseSection = () => {
  const expertiseAreas = [
  {
    icon: Cpu,
    title: "Full-Custom Analog & RF Layout",
    description: "Precision layouts for high-frequency, low-noise designs"
  },
  {
    icon: Zap,
    title: "Mixed-Signal Integration",
    description: "Seamless integration of digital and analog blocks"
  },
  {
    icon: Layers,
    title: "Advanced Technology Nodes",
    description: "Expertise from 4nm FinFET to mature aerospace nodes"
  },
  {
    icon: Shield,
    title: "Physical Verification & Tapeout",
    description: "LVS, DRC, PEX sign-off for mission-critical ICs"
  },
  {
    icon: Settings,
    title: "Design for Manufacturability",
    description: "Layout strategies to ensure yield and reliability in harsh environments"
  }
];


  return (
    <section id="expertise" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Areas of Our <span className="gradient-text">Expertise</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {expertiseAreas.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <div 
                  key={index}
                  className="flex items-start space-x-4 p-6 aerospace-card hover-lift slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{area.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{area.description}</p>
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

export default ExpertiseSection;