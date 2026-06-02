import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, ShoppingBag, User } from 'lucide-react';
import { useStitch } from '../context/StitchContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { setCartOpen, setProfileOpen, cart } = useStitch();

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      navigate(`/search?q=${e.target.value}`);
    }
  };

  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="fixed top-6 left-0 w-full z-[100] px-4 md:px-margin-desktop">
      <nav className="max-w-[1440px] mx-auto glass-slab rounded-full px-8 py-3 flex justify-between items-center">
        {/* Brand Headline */}
        <Link to="/" className="font-headline-lg text-2xl font-black tracking-tighter text-white active:scale-95 transition-transform">
          MODA
        </Link>

        {/* Original Navigation Menu */}
        <div className="hidden md:flex gap-10 items-center">
          <Link to="/" className="text-white font-bold border-b-2 border-white pb-1 text-[12px] uppercase tracking-widest transition-colors duration-300">
            Discover
          </Link>
          <Link to="/search" className="text-on-surface-variant hover:text-white transition-colors duration-300 text-[12px] uppercase tracking-widest font-semibold">
            New In
          </Link>
          <Link to="/search" className="text-on-surface-variant hover:text-white transition-colors duration-300 text-[12px] uppercase tracking-widest font-semibold">
            Boutiques
          </Link>
          <Link to="/search" className="text-on-surface-variant hover:text-white transition-colors duration-300 text-[12px] uppercase tracking-widest font-semibold">
            Exclusive
          </Link>
        </div>

        {/* Search & Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center bg-white/5 rounded-full px-4 py-1.5 border border-white/10 focus-within:border-white/30 transition-all">
            <Search className="text-on-surface-variant w-[18px] h-[18px]" />
            <input 
              className="bg-transparent border-none focus:ring-0 outline-none text-sm w-32 lg:w-48 text-on-surface placeholder:text-on-surface-variant/50 ml-2" 
              placeholder="Search..." 
              type="text"
              onKeyDown={handleSearch}
            />
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => alert('Delivery Zone: Bengaluru District (High-Speed Courier Active)')}
              title="Change Location"
              className="relative text-white cursor-pointer hover:scale-110 active:scale-90 transition-all focus:outline-none"
            >
              <MapPin className="w-[24px] h-[24px]" />
            </button>
            
            <button 
              onClick={() => setCartOpen(true)}
              title="Shopping Cart"
              className="relative text-white cursor-pointer hover:scale-110 active:scale-90 transition-all focus:outline-none"
            >
              <ShoppingBag className="w-[24px] h-[24px]" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border border-black shadow-[0_0_10px_rgba(236,72,153,0.5)]">
                  {totalCartCount}
                </span>
              )}
            </button>
            
            <button 
              onClick={() => setProfileOpen(true)}
              title="User Profile"
              className="relative text-white cursor-pointer hover:scale-110 active:scale-90 transition-all focus:outline-none"
            >
              <User className="w-[24px] h-[24px]" />
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
