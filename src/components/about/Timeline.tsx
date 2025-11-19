import { Building2, Users, Award, TrendingUp } from "lucide-react";

const milestones = [
  {
    year: "2004",
    icon: Building2,
    title: "Company Founded",
    description: "Started with a small warehouse serving local contractors",
  },
  {
    year: "2010",
    icon: Users,
    title: "Expanded Team",
    description: "Grew to 50+ employees and multiple distribution centers",
  },
  {
    year: "2015",
    icon: Award,
    title: "Industry Recognition",
    description: "Received Excellence in Construction Supply award",
  },
  {
    year: "2024",
    icon: TrendingUp,
    title: "Market Leader",
    description: "Serving 1000+ clients across the region with premium materials",
  },
];

const Timeline = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Our Journey</h2>
          <p className="text-xl text-muted-foreground">Two decades of excellence and innovation</p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary transform -translate-x-1/2" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isEven ? "md:text-right" : "md:text-left"}`}>
                    <div className="glass-card rounded-2xl p-8 hover-lift inline-block w-full md:w-auto">
                      <div className="flex items-center gap-4 mb-4 justify-center md:justify-start">
                        <span className="text-4xl font-bold text-primary">{milestone.year}</span>
                      </div>
                      <h3 className="text-2xl font-bold mb-3 text-foreground">{milestone.title}</h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-elevated">
                      <Icon className="text-white" size={28} />
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
