import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { allProducts } from '../data/dummyData';
import ProductCard from '../components/ProductCard';
import { SlidersHorizontal } from 'lucide-react';

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category');
  
  const [filteredProducts, setFilteredProducts] = useState(allProducts);
  const [activeCategory, setActiveCategory] = useState(categoryParam || 'All');

  const categories = ['All', 'Hoodies', 'Jeans', 'T-Shirts', 'Shirts'];

  useEffect(() => {
    let results = allProducts;

    if (query) {
      results = results.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.brand.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (activeCategory !== 'All') {
      results = results.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());
    }

    setFilteredProducts(results);
  }, [query, activeCategory]);

  return (
    <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
          {query ? `Search Results for "${query}"` : 'Explore'}
        </h1>
        <p className="text-on-surface-variant font-medium">
          Found {filteredProducts.length} items
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Filters Sidebar */}
        <div className="w-full lg:w-64 shrink-0">
          <div className="glass-slab rounded-xl p-6 sticky top-32">
            <div className="flex items-center gap-2 mb-6">
              <SlidersHorizontal className="w-5 h-5 text-white" />
              <h3 className="font-bold text-white tracking-widest uppercase">Filters</h3>
            </div>
            
            <div className="mb-8">
              <h4 className="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant mb-4">Categories</h4>
              <div className="flex flex-col gap-3">
                {categories.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-left text-sm font-semibold transition-colors ${
                      activeCategory === cat ? 'text-primary' : 'text-on-surface hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="flex-grow">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="glass-slab rounded-xl p-12 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">No results found</h3>
              <p className="text-on-surface-variant">Try adjusting your filters or search query.</p>
              <button 
                onClick={() => { setActiveCategory('All'); window.history.replaceState({}, '', '/search'); }}
                className="mt-6 border border-white/20 text-white px-8 py-3 rounded-lg text-[12px] font-bold tracking-widest hover:bg-white hover:text-black transition-all"
              >
                CLEAR FILTERS
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResultsPage;
