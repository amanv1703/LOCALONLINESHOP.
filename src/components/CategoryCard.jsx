import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  if (category.size === 'large') {
    return (
      <div className="relative h-[420px] md:h-[600px] rounded-2xl overflow-hidden group">
        <Link to={`/search?category=${category.name}`} className="block w-full h-full">
          <img
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            src={category.image}
            alt={category.name}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8">
            <h3 className="text-4xl md:text-6xl font-black tracking-tighter italic text-white mb-4">
              {category.name}
            </h3>
            <span className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-2.5 rounded-lg text-[11px] font-bold tracking-widest hover:bg-white hover:text-black transition-colors duration-200">
              EXPLORE
            </span>
          </div>
        </Link>
      </div>
    );
  }

  return (
    <div className="relative h-[220px] md:h-[280px] rounded-2xl overflow-hidden group">
      <Link to={`/search?category=${category.name}`} className="block w-full h-full">
        <img
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          src={category.image}
          alt={category.name}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors duration-300" />
        <div className="absolute bottom-5 left-5">
          <h3 className="text-lg font-bold tracking-tight text-white">{category.name}</h3>
        </div>
      </Link>
    </div>
  );
};

export default React.memo(CategoryCard);
