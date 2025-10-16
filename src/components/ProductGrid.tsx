import { ProductCard } from "./ProductCard";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 24899,
    category: "Audio",
    image: product1,
  },
  {
    id: 2,
    name: "Luxury Minimalist Watch",
    price: 37349,
    category: "Accessories",
    image: product2,
  },
  {
    id: 3,
    name: "Designer Sunglasses",
    price: 16599,
    category: "Fashion",
    image: product3,
  },
  {
    id: 4,
    name: "Premium Leather Backpack",
    price: 29049,
    category: "Bags",
    image: product4,
  },
  {
    id: 5,
    name: "Sleek Smartphone",
    price: 74699,
    category: "Electronics",
    image: product5,
  },
  {
    id: 6,
    name: "Premium Coffee Maker",
    price: 45649,
    category: "Home",
    image: product6,
  },
];

export const ProductGrid = () => {
  return (
    <section id="products" className="w-full py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Featured Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of premium products crafted for excellence
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product) => (
            <div key={product.id} className="animate-fade-in">
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
