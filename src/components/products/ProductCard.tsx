import { Product } from "@/lib/products";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

const ProductCard = ({ product, onClick }: ProductCardProps) => {
  return (
    <div className="glass-card rounded-2xl overflow-hidden hover-lift cursor-pointer group" onClick={onClick}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-steel/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <Button
            variant="secondary"
            size="sm"
            className="w-full bg-white/90 hover:bg-white"
          >
            <Eye size={16} className="mr-2" />
            Quick View
          </Button>
        </div>
      </div>
      <div className="p-6">
        <p className="text-sm text-primary font-medium mb-2">{product.category}</p>
        <h3 className="text-xl font-bold mb-2 text-foreground">{product.name}</h3>
        <p className="text-muted-foreground text-sm line-clamp-2">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductCard;
