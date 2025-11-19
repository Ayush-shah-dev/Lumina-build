import Timeline from "@/components/about/Timeline";
import Mission from "@/components/about/Mission";

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
              About BuildMaster
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              For over 20 years, we've been the trusted partner for contractors and builders, 
              supplying premium construction materials and delivering exceptional service across the region.
            </p>
          </div>
        </div>
      </section>

      <Timeline />
      <Mission />

      {/* Stats Section */}
      <section className="py-20 bg-steel text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "20+", label: "Years Experience" },
              { number: "1000+", label: "Happy Clients" },
              { number: "5000+", label: "Projects Completed" },
              { number: "24/7", label: "Customer Support" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2 gradient-text">{stat.number}</div>
                <div className="text-steel-light">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
