import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Lock } from 'lucide-react';
import { useStitch } from '../context/StitchContext';

const CartDrawer = () => {
  const { cartOpen, setCartOpen, cart, updateQuantity, removeFromCart } = useStitch();

  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop Shadow overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[200]"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-screen w-full sm:w-[450px] bg-[#0c0e10]/95 border-l border-white/10 z-[201] flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/25">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-black uppercase tracking-widest text-white">Your Bag</h2>
                <span className="bg-primary/20 text-primary text-[10px] font-black px-2.5 py-0.5 rounded-full border border-primary/20">
                  {totalCartCount}
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/15 flex items-center justify-center hover:bg-white/10 hover:border-white/30 text-white transition-all active:scale-95 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-6 no-scrollbar space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                    <ShoppingBag className="w-8 h-8 text-on-surface-variant/40" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">Cart is empty</h3>
                  <p className="text-on-surface-variant text-sm max-w-[250px]">
                    Looks like you haven't added any luxury pieces yet.
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-8 px-8 py-3.5 bg-white text-black font-black uppercase tracking-widest text-[11px] rounded-xl hover:bg-primary hover:text-white transition-all active:scale-95"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                cart.map((item, index) => (
                  <motion.div
                    key={`${item.product.id}-${item.size}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="glass-slab p-4 rounded-xl flex gap-4 border border-white/5 relative overflow-hidden group"
                  >
                    {/* Item Thumbnail */}
                    <div className="w-20 h-24 rounded-lg overflow-hidden bg-black shrink-0 border border-white/10">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Item Meta info */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-white text-sm truncate pr-6 group-hover:text-primary transition-colors">
                          {item.product.name}
                        </h4>
                        <div className="flex gap-3 text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mt-1">
                          <span>Size: {item.size}</span>
                          <span>•</span>
                          <span>{item.product.brand}</span>
                        </div>
                      </div>

                      {/* Controls and Price */}
                      <div className="flex justify-between items-end mt-4">
                        <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg p-1">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                            className="w-6 h-6 rounded flex items-center justify-center hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-white px-2 min-w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                            className="w-6 h-6 rounded flex items-center justify-center hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        
                        <div className="text-right">
                          <span className="text-sm font-black text-white">
                            ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Remove Action Button */}
                    <button
                      onClick={() => removeFromCart(item.product.id, item.size)}
                      className="absolute top-4 right-4 text-on-surface-variant/40 hover:text-primary transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Drawer Footer summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-black/40 backdrop-blur-xl">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm font-bold text-on-surface-variant">
                    <span>Subtotal</span>
                    <span className="text-white">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-xs text-on-surface-variant/70 font-semibold">
                    <span>Shipping & Taxes</span>
                    <span className="text-green-400 font-bold uppercase tracking-wider">Free (Express)</span>
                  </div>
                  <div className="w-full h-px bg-white/5 my-2" />
                  <div className="flex justify-between text-base font-black text-white uppercase tracking-widest">
                    <span>Estimated Total</span>
                    <span className="text-primary">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  onClick={() => alert('Proceeding to secure partner boutique nodes...')}
                  className="w-full bg-white text-black font-black uppercase tracking-[0.15em] text-[12px] py-4.5 rounded-xl hover:bg-primary hover:text-white transition-all duration-300 flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] active:scale-98"
                >
                  <Lock className="w-4 h-4" /> SECURE CHECKOUT
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
