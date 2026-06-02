import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const StoreCard = ({ store }) => {
  return (
    <Link
      to={`/store/${store.id}`}
      className="glass-slab rounded-xl p-4 sm:p-6 flex items-center gap-4 sm:gap-6 group cursor-pointer hover:bg-white/[0.05] transition-all duration-500 active:scale-[0.98]"
    >
      {/* Grayscale-to-Color image transition (Responsive scale) */}
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-black shrink-0 border border-white/10 group-hover:border-white/30 transition-all duration-500">
        <img 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
          src={store.image} 
          alt={store.name}
          loading="lazy"
        />
      </div>

      <div className="flex-grow min-w-0">
        <div className="flex justify-between items-start mb-1 gap-2">
          <h4 className="text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-primary transition-colors duration-300 truncate">
            {store.name}
          </h4>
          <span className="text-green-400 text-[8px] font-black tracking-widest bg-green-400/10 px-2 py-0.5 rounded shrink-0">
            {store.status}
          </span>
        </div>
        <p className="text-xs text-on-surface-variant/80 mb-3 truncate font-medium">{store.description}</p>
        <div className="flex items-center gap-1.5">
          <Star className="w-[14px] h-[14px] text-white fill-white" />
          <span className="text-[10px] font-bold tracking-widest text-white/70">
            {store.rating} ({store.reviews})
          </span>
        </div>
      </div>
    </Link>
  );
};

export default React.memo(StoreCard);
