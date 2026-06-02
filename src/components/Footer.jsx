import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-surface-container-lowest full-width border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-16 max-w-[1440px] mx-auto relative z-10">
        <div className="font-black text-3xl tracking-tighter text-white italic">MODA</div>
        <div className="flex gap-12 my-10 md:my-0">
          <Link to="#" className="text-on-surface-variant hover:text-white transition-all text-[11px] font-bold uppercase tracking-[0.2em]">Legal</Link>
          <Link to="#" className="text-on-surface-variant hover:text-white transition-all text-[11px] font-bold uppercase tracking-[0.2em]">Privacy</Link>
          <Link to="#" className="text-on-surface-variant hover:text-white transition-all text-[11px] font-bold uppercase tracking-[0.2em]">Shipping</Link>
          <Link to="#" className="text-on-surface-variant hover:text-white transition-all text-[11px] font-bold uppercase tracking-[0.2em]">Stores</Link>
        </div>
        <div className="text-[11px] font-bold tracking-[0.1em] text-on-surface-variant/50 uppercase">
          © 2024 MODA MARKETPLACE. NOIR ETALIER.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
