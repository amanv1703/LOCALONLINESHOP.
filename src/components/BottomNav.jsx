import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Store, Compass, ShoppingCart, User } from 'lucide-react';
import { useStitch } from '../context/StitchContext';

const BottomNav = () => {
  const { pathname } = useLocation();
  const { setCartOpen, setProfileOpen, cart } = useStitch();

  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="md:hidden fixed bottom-6 left-4 right-4 z-50 glass-slab rounded-full flex justify-around items-center px-6 py-4 shadow-2xl">
      <Link 
        to="/" 
        className={`flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-transform ${pathname === '/' ? 'text-primary' : 'text-on-surface-variant/60 hover:text-white'}`}
      >
        <Store className="w-6 h-6" />
        <span className="text-[9px] font-bold uppercase tracking-widest mt-1.5">Shop</span>
      </Link>
      
      <Link 
        to="/search" 
        className={`flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-transform ${pathname === '/search' ? 'text-primary' : 'text-on-surface-variant/60 hover:text-white'}`}
      >
        <Compass className="w-6 h-6" />
        <span className="text-[9px] font-bold uppercase tracking-widest mt-1.5">Explore</span>
      </Link>
      
      <button 
        onClick={() => setCartOpen(true)}
        className="relative flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-transform text-on-surface-variant/60 hover:text-white focus:outline-none"
      >
        <ShoppingCart className="w-6 h-6" />
        {totalCartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-primary text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-[0_0_8px_rgba(236,72,153,0.5)]">
            {totalCartCount}
          </span>
        )}
        <span className="text-[9px] font-bold uppercase tracking-widest mt-1.5">Cart</span>
      </button>
      
      <button 
        onClick={() => setProfileOpen(true)}
        className="flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-transform text-on-surface-variant/60 hover:text-white focus:outline-none"
      >
        <User className="w-6 h-6" />
        <span className="text-[9px] font-bold uppercase tracking-widest mt-1.5">Profile</span>
      </button>
    </nav>
  );
};

export default BottomNav;
