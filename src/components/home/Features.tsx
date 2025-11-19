import { Award, Clock, Package } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "Only the finest building materials from trusted manufacturers worldwide.",
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "Fast and reliable delivery to keep your projects on schedule.",
  },
  {
    icon: Package,
    title: "Wide Range",
    description: "Comprehensive selection of construction materials under one roof.",
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6">
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
