import { Link } from 'react-router-dom';
import { ShoppingBag, User, LogOut, LayoutDashboard, Menu, X } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const { totalItems } = useCart();
  const { user, logout, isOwner } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="font-display text-2xl font-semibold tracking-wide">
          MAISON
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <Link to="/category/men" className="hover:text-accent transition-colors">Men</Link>
          <Link to="/category/women" className="hover:text-accent transition-colors">Women</Link>
          <Link to="/category/unisex" className="hover:text-accent transition-colors">Unisex</Link>
        </div>

        <div className="flex items-center gap-3">
          {isOwner && (
            <Link to="/owner">
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <LayoutDashboard className="h-5 w-5" />
              </Button>
            </Link>
          )}

          <Link to="/cart" className="relative">
            <Button variant="ghost" size="icon">
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>

          {user ? (
            <Button variant="ghost" size="icon" onClick={logout}>
              <LogOut className="h-5 w-5" />
            </Button>
          ) : (
            <Link to="/login">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          )}

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-background px-6 py-4 space-y-3 animate-fade-in">
          <Link to="/category/men" className="block py-2 text-sm font-medium" onClick={() => setMobileOpen(false)}>Men</Link>
          <Link to="/category/women" className="block py-2 text-sm font-medium" onClick={() => setMobileOpen(false)}>Women</Link>
          <Link to="/category/unisex" className="block py-2 text-sm font-medium" onClick={() => setMobileOpen(false)}>Unisex</Link>
          {isOwner && (
            <Link to="/owner" className="block py-2 text-sm font-medium" onClick={() => setMobileOpen(false)}>Dashboard</Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
