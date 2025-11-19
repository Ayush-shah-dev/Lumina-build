import { categories } from "@/lib/products";

interface FiltersProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const Filters = ({ selectedCategory, onCategoryChange }: FiltersProps) => {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-6 py-3 rounded-full font-medium transition-all ${
            selectedCategory === category
              ? "bg-gradient-to-r from-primary to-accent text-white shadow-elevated"
              : "bg-card text-foreground hover:bg-muted border border-border"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default Filters;
