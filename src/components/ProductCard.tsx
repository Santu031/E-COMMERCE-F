import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

export const ProductCard = ({ id, name, price, image, category }: ProductCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({ id, name, price, image, category });
  };

  return (
    <Card className="group overflow-hidden">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img 
          src={image} 
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 bg-background/80 backdrop-blur hover:bg-background"
          onClick={() => setIsLiked(!isLiked)}
        >
          <Heart 
            className={`h-5 w-5 transition-colors ${
              isLiked ? "fill-red-500 text-red-500" : "text-foreground"
            }`}
          />
        </Button>
      </div>
      
      <CardContent className="p-4 space-y-2">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          {category}
        </p>
        <h3 className="font-semibold text-lg line-clamp-1">
          {name}
        </h3>
        <p className="text-2xl font-bold text-primary">
          ₹{price.toLocaleString('en-IN')}
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button 
          variant="cart" 
          className="w-full"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};
