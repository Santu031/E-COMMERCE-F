import { ShoppingCart, Search, Menu, User, X, LogOut, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { CartDrawer } from "./CartDrawer";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Header = () => {
  const { totalItems } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const scrollToSection = (id: string) => {
    // If not on home page, navigate to home first
    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-8">
              <button 
                onClick={handleLogoClick}
                className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent hover:opacity-80 transition-opacity"
              >
                ShopHub
              </button>
              
              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-6">
                <button 
                  onClick={() => scrollToSection("hero")}
                  className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection("products")}
                  className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                >
                  Products
                </button>
                <button 
                  onClick={() => {
                    navigate('/contact');
                    setMobileMenuOpen(false);
                  }}
                  className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                >
                  Contact
                </button>
              </nav>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="icon" 
                className="hidden sm:inline-flex"
                onClick={() => setSearchOpen(true)}
              >
                <Search className="h-5 w-5" />
              </Button>
              
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
                      <User className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>
                      {user?.firstName || user?.email}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate('/profile')}>
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => {
                      navigate('/profile');
                      // Wait for navigation, then switch to orders tab
                      setTimeout(() => {
                        const ordersTab = document.querySelector('[value="orders"]') as HTMLElement;
                        ordersTab?.click();
                      }, 100);
                    }}>
                      Orders
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="text-red-600">
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="hidden sm:inline-flex"
                  onClick={() => navigate('/login')}
                >
                  <LogIn className="h-5 w-5" />
                </Button>
              )}
              
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative"
                onClick={() => setCartOpen(true)}
              >
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs animate-scale-in"
                  >
                    {totalItems}
                  </Badge>
                )}
              </Button>

              <Button 
                variant="ghost" 
                size="icon" 
                className="md:hidden"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />

      {/* Mobile Menu */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              ShopHub
            </SheetTitle>
          </SheetHeader>
          
          <nav className="flex flex-col gap-4 mt-8">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-left text-lg font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("products")}
              className="text-left text-lg font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
            >
              Products
            </button>
            <button
              onClick={() => {
                navigate('/contact');
                setMobileMenuOpen(false);
              }}
              className="text-left text-lg font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
            >
              Contact
            </button>
            <div className="h-px bg-border my-2" />
            <button
              onClick={() => {
                setSearchOpen(true);
                setMobileMenuOpen(false);
              }}
              className="text-left text-lg font-medium text-foreground/80 hover:text-foreground transition-colors py-2 flex items-center gap-2"
            >
              <Search className="h-5 w-5" />
              Search
            </button>
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => {
                    navigate('/profile');
                    setMobileMenuOpen(false);
                  }}
                  className="text-left text-lg font-medium text-foreground/80 hover:text-foreground transition-colors py-2 flex items-center gap-2"
                >
                  <User className="h-5 w-5" />
                  {user?.firstName || 'Account'}
                </button>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-left text-lg font-medium text-red-600 hover:text-red-700 transition-colors py-2 flex items-center gap-2"
                >
                  <LogOut className="h-5 w-5" />
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  navigate('/login');
                  setMobileMenuOpen(false);
                }}
                className="text-left text-lg font-medium text-foreground/80 hover:text-foreground transition-colors py-2 flex items-center gap-2"
              >
                <LogIn className="h-5 w-5" />
                Login
              </button>
            )}
          </nav>
        </SheetContent>
      </Sheet>

      {/* Search Dialog */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search Products
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              type="search"
              placeholder="Search for products..."
              className="w-full"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const searchQuery = e.currentTarget.value;
                  if (searchQuery.trim()) {
                    setSearchOpen(false);
                    // Navigate to home and scroll to products
                    if (location.pathname !== '/') {
                      navigate('/');
                      setTimeout(() => {
                        const productsSection = document.getElementById('products');
                        productsSection?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    } else {
                      const productsSection = document.getElementById('products');
                      productsSection?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }
              }}
            />
            <div className="text-sm text-muted-foreground">
              <p className="mb-2 font-semibold">Quick tips:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Press Enter to search and view products</li>
                <li>Try: "headphones", "watch", "camera", "backpack"</li>
                <li>Browse all products on the home page</li>
              </ul>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={() => {
                  setSearchOpen(false);
                  if (location.pathname !== '/') {
                    navigate('/');
                    setTimeout(() => {
                      const productsSection = document.getElementById('products');
                      productsSection?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  } else {
                    const productsSection = document.getElementById('products');
                    productsSection?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="flex-1"
              >
                View All Products
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setSearchOpen(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
