import { Target, Eye, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To provide contractors and builders with the highest quality construction materials, delivered on time with exceptional customer service.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description: "To be the most trusted building materials supplier, setting industry standards for quality, innovation, and sustainability.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description: "Quality, integrity, reliability, and customer satisfaction are the cornerstones of everything we do.",
  },
];

const Mission = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 text-center hover-lift"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6 shadow-elevated">
                  <Icon className="text-white" size={36} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Mission;
