import cementImg from "@/assets/products/cement.jpg";
import tmtImg from "@/assets/products/tmt-bars.jpg";
import bricksImg from "@/assets/products/bricks.jpg";
import tilesImg from "@/assets/products/tiles.jpg";
import plumbingImg from "@/assets/products/plumbing.jpg";
import electricalImg from "@/assets/products/electrical.jpg";
import hardwareImg from "@/assets/products/hardware.jpg";
import aggregatesImg from "@/assets/products/aggregates.jpg";

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  features: string[];
}

export const categories = [
  "All",
  "Cement & Concrete",
  "Steel & Reinforcement",
  "Bricks & Blocks",
  "Tiles & Flooring",
  "Plumbing",
  "Electrical",
  "Hardware Tools",
  "Aggregates",
];

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Portland Cement",
    category: "Cement & Concrete",
    image: cementImg,
    description: "High-strength Portland cement ideal for all construction applications. Meets international quality standards.",
    features: ["High compressive strength", "Low heat of hydration", "Superior workability", "Consistent quality"],
  },
  {
    id: "2",
    name: "TMT Steel Bars",
    category: "Steel & Reinforcement",
    image: tmtImg,
    description: "Thermomechanically treated reinforcement bars with excellent ductility and strength for structural applications.",
    features: ["High tensile strength", "Superior bendability", "Earthquake resistant", "Corrosion resistant"],
  },
  {
    id: "3",
    name: "Red Clay Bricks",
    category: "Bricks & Blocks",
    image: bricksImg,
    description: "Premium quality fired clay bricks with uniform size and excellent load-bearing capacity.",
    features: ["High compressive strength", "Low water absorption", "Thermal insulation", "Eco-friendly"],
  },
  {
    id: "4",
    name: "Ceramic Floor Tiles",
    category: "Tiles & Flooring",
    image: tilesImg,
    description: "Elegant ceramic tiles with superior finish and durability for residential and commercial spaces.",
    features: ["Scratch resistant", "Easy to clean", "Wide design range", "Water resistant"],
  },
  {
    id: "5",
    name: "Plumbing Fittings",
    category: "Plumbing",
    image: plumbingImg,
    description: "Complete range of high-quality plumbing pipes, fittings, and accessories for all applications.",
    features: ["Leak-proof", "Corrosion resistant", "Easy installation", "Long-lasting"],
  },
  {
    id: "6",
    name: "Electrical Wires & Cables",
    category: "Electrical",
    image: electricalImg,
    description: "Premium copper electrical wires and cables with superior conductivity and safety features.",
    features: ["High conductivity", "Fire retardant", "ISI certified", "Durable insulation"],
  },
  {
    id: "7",
    name: "Hardware Tools Kit",
    category: "Hardware Tools",
    image: hardwareImg,
    description: "Professional-grade construction tools and hardware for contractors and builders.",
    features: ["Durable construction", "Ergonomic design", "Professional quality", "Complete range"],
  },
  {
    id: "8",
    name: "Construction Aggregates",
    category: "Aggregates",
    image: aggregatesImg,
    description: "Premium quality sand, gravel, and crushed stone for concrete and construction applications.",
    features: ["Graded quality", "Clean & washed", "Consistent sizing", "Bulk availability"],
  },
];
