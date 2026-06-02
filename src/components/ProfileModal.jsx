import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, MapPin, Mail, History, ChevronRight } from 'lucide-react';
import { useStitch } from '../context/StitchContext';

const ProfileModal = () => {
  const { profileOpen, setProfileOpen, user } = useStitch();

  return (
    <AnimatePresence>
      {profileOpen && (
        <>
          {/* Backdrop Shadow Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setProfileOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200]"
          />

          {/* Modal Panel Container */}
          <div className="fixed inset-0 z-[201] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-[550px] bg-[#0c0e10]/95 border border-white/10 rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.85)] overflow-hidden backdrop-blur-2xl flex flex-col"
            >
              {/* Top Laser Divide effect */}
              <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent" />

              {/* Close Button */}
              <button
                onClick={() => setProfileOpen(false)}
                className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/5 border border-white/15 flex items-center justify-center hover:bg-white/10 hover:border-white/30 text-white transition-all active:scale-95 z-10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Profile Body Scroll Container */}
              <div className="p-6 md:p-8 overflow-y-auto max-h-[85vh] no-scrollbar space-y-8">
                {/* Header Information */}
                <div className="flex items-center gap-5">
                  {/* Glass Avatar Container */}
                  <div className="w-16 h-16 rounded-2xl glass-slab border border-white/10 flex items-center justify-center bg-white/5 shrink-0 relative overflow-hidden">
                    <span className="text-xl font-black text-white">JV</span>
                    {/* Glowing Accent Spot */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent pointer-events-none" />
                  </div>
                  
                  <div className="min-w-0">
                    <h2 className="text-xl font-black text-white uppercase tracking-tight">{user.name}</h2>
                    <p className="text-xs text-on-surface-variant font-medium flex items-center gap-1.5 mt-0.5">
                      <Mail className="w-3.5 h-3.5" /> {user.email}
                    </p>
                  </div>
                </div>

                {/* Loyalty Tier Status Card */}
                <div className="glass-slab rounded-xl p-5 border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent relative overflow-hidden">
                  <div className="relative z-10 flex justify-between items-start">
                    <div>
                      <span className="text-[9px] font-black tracking-[0.25em] text-primary uppercase block mb-1">
                        Membership Level
                      </span>
                      <h3 className="text-lg font-black text-white uppercase tracking-wide flex items-center gap-2">
                        <Award className="w-5 h-5 text-yellow-400" /> {user.tier}
                      </h3>
                      <p className="text-xs text-on-surface-variant mt-2 font-medium">
                        Unlock express logistics nodes & exclusive shop drops.
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] font-black tracking-[0.2em] text-on-surface-variant uppercase block">
                        Stitch Points
                      </span>
                      <span className="text-xl font-black text-white font-mono">
                        {user.points.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* High Tech grid accent overlay */}
                  <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
                </div>

                {/* Address Section */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black tracking-[0.2em] uppercase text-on-surface-variant flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-primary" /> Delivery Nodes
                  </h4>
                  <div className="glass-slab p-4 rounded-xl border border-white/5 bg-black/10">
                    <p className="text-xs font-semibold text-white/90 leading-relaxed">
                      {user.address}
                    </p>
                    <button className="text-[9px] font-black tracking-widest text-primary hover:text-white uppercase mt-3 transition-colors border-b border-primary/20 hover:border-white pb-0.5 focus:outline-none">
                      Manage Registry
                    </button>
                  </div>
                </div>

                {/* Orders History List */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black tracking-[0.2em] uppercase text-on-surface-variant flex items-center gap-2">
                    <History className="w-3.5 h-3.5 text-primary" /> Order History
                  </h4>
                  
                  <div className="space-y-3">
                    {user.orders.map((order) => (
                      <div
                        key={order.id}
                        className="glass-slab p-4 rounded-xl border border-white/5 flex justify-between items-center bg-black/20 hover:bg-black/40 transition-colors"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-white">{order.id}</span>
                            <span className="bg-green-400/10 text-green-400 text-[8px] font-black px-2 py-0.5 rounded border border-green-400/15 uppercase tracking-wider">
                              {order.status}
                            </span>
                          </div>
                          <span className="text-[10px] text-on-surface-variant font-semibold">
                            {order.date}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-black text-white">
                            ₹{order.total.toLocaleString('en-IN')}
                          </span>
                          <ChevronRight className="w-4 h-4 text-on-surface-variant" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer block */}
              <div className="p-6 border-t border-white/10 bg-black/30 text-center">
                <button
                  onClick={() => alert('Signing out of MODA nodes...')}
                  className="text-[10px] font-black tracking-[0.2em] text-primary/80 hover:text-primary uppercase transition-colors focus:outline-none"
                >
                  DISCONNECT IDENTITY
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProfileModal;
