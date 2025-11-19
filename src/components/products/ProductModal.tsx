import { Product } from "@/lib/products";
import { X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

const ProductModal = ({ product, onClose }: ProductModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-steel/80 backdrop-blur-sm animate-fade-in-up">
      <div className="glass-card rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="sticky top-0 bg-card/95 backdrop-blur-sm p-6 flex items-center justify-between border-b border-border">
          <h2 className="text-2xl font-bold text-foreground">{product.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Image */}
            <div className="rounded-2xl overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div>
              <p className="text-primary font-medium mb-4">{product.category}</p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {product.description}
              </p>

              <h3 className="text-lg font-bold mb-4 text-foreground">Key Features</h3>
              <ul className="space-y-3 mb-8">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check size={14} className="text-primary" />
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex gap-4">
                <Button className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity">
                  Request Quote
                </Button>
                <Button variant="outline" className="flex-1">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
