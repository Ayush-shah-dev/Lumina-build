import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import cementImg from "@/assets/products/cement.jpg";
import tmtImg from "@/assets/products/tmt-bars.jpg";
import bricksImg from "@/assets/products/bricks.jpg";
import tilesImg from "@/assets/products/tiles.jpg";

const products = [
  { name: "Premium Cement", image: cementImg, category: "Cement & Concrete" },
  { name: "TMT Steel Bars", image: tmtImg, category: "Steel & Reinforcement" },
  { name: "Red Clay Bricks", image: bricksImg, category: "Bricks & Blocks" },
  { name: "Ceramic Tiles", image: tilesImg, category: "Tiles & Flooring" },
];

const ProductsCarousel = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Our Products
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our comprehensive range of premium building materials
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group glass-card rounded-2xl overflow-hidden hover-lift cursor-pointer"
              onClick={() => navigate("/products")}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-primary font-medium mb-2">{product.category}</p>
                <h3 className="text-xl font-bold text-foreground">{product.name}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            onClick={() => navigate("/products")}
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity group"
          >
            View All Products
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductsCarousel;
