import React from 'react';
import Navbar from './Navbar';
import BottomNav from './BottomNav';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import ProfileModal from './ProfileModal';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-surface-container-lowest text-on-surface selection:bg-primary selection:text-on-primary overflow-x-hidden relative">
      <Navbar />
      <main className="pb-24 pt-24">
        {children}
      </main>
      <Footer />
      <BottomNav />

      {/* Global Interactive Overlays */}
      <CartDrawer />
      <ProfileModal />
    </div>
  );
};

export default Layout;
