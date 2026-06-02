import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { stores, allProducts } from '../data/dummyData';
import ProductCard from '../components/ProductCard';
import { ChevronLeft, Star, MapPin } from 'lucide-react';

const StorePage = () => {
  const { id } = useParams();
  const store = stores.find(s => s.id === id) || stores[0];
  const storeProducts = allProducts.filter(p => p.storeId === store.id);

  return (
    <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-12">
      <Link to="/" className="inline-flex items-center text-on-surface-variant hover:text-white mb-8 transition-colors">
        <ChevronLeft className="w-5 h-5 mr-1" />
        <span className="text-[12px] font-bold tracking-widest uppercase">Back</span>
      </Link>

      {/* Store Header */}
      <div className="glass-slab rounded-2xl p-8 md:p-12 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img src={store.image} alt="Background" className="w-full h-full object-cover blur-2xl" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center">
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-xl overflow-hidden bg-black shrink-0 border-2 border-white/10 shadow-2xl">
            <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-4 mb-3">
              <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">{store.name}</h1>
              <span className={`${store.statusColor} text-[10px] font-black tracking-widest px-3 py-1 rounded-full`}>
                {store.status}
              </span>
            </div>
            <p className="text-lg text-on-surface-variant mb-6 font-medium">{store.description}</p>
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-1.5">
                <Star className="w-5 h-5 text-white fill-white" />
                <span className="text-sm font-bold text-white">{store.rating} ({store.reviews} Reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 text-on-surface-variant">
                <MapPin className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-wider">Downtown District</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Store Inventory */}
      <div>
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl font-black tracking-tight text-white">Store Inventory</h2>
          <span className="text-[12px] font-bold tracking-widest text-on-surface-variant uppercase">{storeProducts.length} Items</span>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {storeProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
          {storeProducts.length === 0 && (
            <div className="col-span-full text-center py-24 text-on-surface-variant">
              No products found for this store.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StorePage;
