import MasonryGallery from "@/components/gallery/MasonryGallery";

const Gallery = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
              Project Gallery
            </h1>
            <p className="text-xl text-muted-foreground">
              Explore our portfolio of successful construction projects
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <MasonryGallery />
        </div>
      </section>
    </>
  );
};

export default Gallery;
