import { useState } from "react";
import project1 from "@/assets/gallery/project-1.jpg";

const galleryImages = [
  { id: 1, src: project1, title: "Modern Commercial Complex", category: "Commercial" },
  { id: 2, src: project1, title: "Residential Tower", category: "Residential" },
  { id: 3, src: project1, title: "Industrial Warehouse", category: "Industrial" },
  { id: 4, src: project1, title: "Luxury Villa Project", category: "Residential" },
  { id: 5, src: project1, title: "Corporate Office Building", category: "Commercial" },
  { id: 6, src: project1, title: "Shopping Mall Construction", category: "Commercial" },
];

const MasonryGallery = () => {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  return (
    <>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {galleryImages.map((image, index) => (
          <div
            key={image.id}
            className="break-inside-avoid animate-fade-in-up hover-lift cursor-pointer"
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => setSelectedImage(image)}
          >
            <div className="glass-card rounded-2xl overflow-hidden group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-steel/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <p className="text-accent text-sm font-medium mb-1">{image.category}</p>
                    <h3 className="text-white font-bold text-lg">{image.title}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-steel/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in-up"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-6xl w-full">
            <div className="rounded-2xl overflow-hidden">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full h-auto"
              />
            </div>
            <div className="text-center mt-6">
              <p className="text-accent text-sm font-medium mb-2">{selectedImage.category}</p>
              <h3 className="text-white font-bold text-2xl">{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MasonryGallery;
