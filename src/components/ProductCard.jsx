import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = React.memo(({ product }) => {
  return (
    <Link
      to={`/product/${product.id}`}
      className="block w-full group active:scale-[0.98] transition-transform duration-300 cursor-pointer"
    >
      {/* 3D Glass Slab Frame with luxury glow & hardware-accelerated translation */}
      <div className="glass-slab rounded-xl overflow-hidden p-2 mb-3 border border-white/5 group-hover:border-white/15 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.3)] group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
        {/* Aspect container with subtle luxury dark overlay */}
        <div className="relative aspect-[4/5] max-h-[260px] rounded-lg overflow-hidden bg-neutral-950">
          <img
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
            src={product.image}
            alt={product.name}
            loading="lazy"
          />

          {/* Premium cinematic subtle vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />
        </div>
      </div>

      {/* Spaced Card Info (Sleek minimalist typography) */}
      <div className="px-1 text-left">
        <h3 className="text-xs sm:text-sm font-bold text-white/90 group-hover:text-primary transition-colors duration-300 truncate tracking-wide">
          {product.name}
        </h3>
      </div>
    </Link>
  );
});

export default ProductCard;

