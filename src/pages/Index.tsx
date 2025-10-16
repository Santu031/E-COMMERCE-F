import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ProductGrid />
        
        {/* Footer */}
        <footer id="footer" className="border-t bg-secondary/30 py-12 mt-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <button 
                  onClick={scrollToTop}
                  className="font-bold text-lg mb-4 bg-gradient-primary bg-clip-text text-transparent hover:opacity-80 transition-opacity text-left"
                >
                  ShopHub
                </button>
                <p className="text-sm text-muted-foreground">
                  Your destination for premium products and exceptional shopping experience.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Shop</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <button 
                      onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                      className="hover:text-foreground transition-colors text-left"
                    >
                      New Arrivals
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                      className="hover:text-foreground transition-colors text-left"
                    >
                      Best Sellers
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                      className="hover:text-foreground transition-colors text-left"
                    >
                      Sale
                    </button>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <button 
                      onClick={() => navigate('/contact')}
                      className="hover:text-foreground transition-colors text-left"
                    >
                      Contact Us
                    </button>
                  </li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Shipping Info</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Returns</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
              <p>© 2025 ShopHub. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
  );
};

export default Index;
