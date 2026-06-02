import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { allProducts, stores } from '../data/dummyData';
import WhatsAppButton from '../components/WhatsAppButton';
import ProductCard from '../components/ProductCard';
import { ChevronLeft, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStitch } from '../context/StitchContext';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const product = allProducts.find(p => p.id === id) || allProducts[0];
  const store = stores.find(s => s.id === product.storeId);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [activeImage, setActiveImage] = useState(product.image);
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useStitch();

  // Gallery array: use product.gallery if exists, otherwise fallback to main image
  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  // Get related products from the same category
  const relatedProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-12"
    >
      <Link to="/" className="inline-flex items-center text-on-surface-variant hover:text-white mb-8 transition-colors">
        <ChevronLeft className="w-5 h-5 mr-1" />
        <span className="text-[12px] font-bold tracking-widest uppercase">Back</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="glass-slab rounded-2xl overflow-hidden aspect-[4/5] bg-black relative group shadow-[0_0_50px_rgba(255,255,255,0.05)] border border-white/5">
            <AnimatePresence mode="wait">
              <motion.img 
                key={activeImage}
                src={activeImage} 
                alt={product.name} 
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            
            {product.tag && (
              <div className="absolute top-6 left-6 z-10">
                <span className="bg-primary/90 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20 text-[10px] font-bold text-white tracking-widest uppercase shadow-lg shadow-primary/20">
                  {product.tag}
                </span>
              </div>
            )}
          </div>
          
          {/* Thumbnails */}
          {gallery.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
              {gallery.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`relative w-20 h-24 rounded-xl overflow-hidden shrink-0 border-2 transition-all duration-300 ${activeImage === img ? 'border-primary shadow-[0_0_20px_rgba(236,72,153,0.3)] scale-105' : 'border-transparent opacity-60 hover:opacity-100 hover:border-white/20'}`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col pt-4">
          <div className="mb-8">
            <Link to={`/store/${store?.id}`} className="inline-block text-primary text-[12px] font-black tracking-[0.3em] uppercase hover:text-white transition-colors mb-4 border-b border-primary/30 hover:border-white pb-1">
              {product.brand}
            </Link>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-6 text-white leading-tight">{product.name}</h1>
            <p className="text-3xl lg:text-4xl font-black text-white">₹{product.price.toLocaleString('en-IN')}</p>
          </div>

          <div className="mb-10">
            <h3 className="text-[12px] font-bold tracking-widest uppercase mb-4 text-on-surface-variant flex items-center gap-2">
              <span className="w-8 h-px bg-on-surface-variant/30"></span> Description
            </h3>
            <p className="text-on-surface leading-relaxed text-lg font-medium">{product.description}</p>
          </div>

          <div className="mb-12">
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-[12px] font-bold tracking-widest uppercase text-on-surface-variant flex items-center gap-2">
                 <span className="w-8 h-px bg-on-surface-variant/30"></span> Select Size
              </h3>
              <button className="text-[10px] tracking-widest uppercase text-on-surface-variant hover:text-white transition-colors border-b border-on-surface-variant/30 hover:border-white pb-0.5">Size Guide</button>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {product.sizes.map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3.5 rounded-xl text-sm font-bold transition-all duration-300 border ${
                    selectedSize === size 
                      ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.2)] scale-[1.02]' 
                      : 'bg-white/5 text-white border-white/10 hover:bg-white/10 hover:border-white/30'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto">
            <button 
              onClick={handleAddToCart}
              className={`w-full font-black uppercase tracking-widest text-[14px] py-5 rounded-2xl transition-all duration-300 flex justify-center items-center gap-3 relative overflow-hidden ${
                isAdded 
                  ? 'bg-green-500 text-white shadow-[0_0_40px_rgba(34,197,94,0.4)]'
                  : 'bg-white text-black hover:bg-primary hover:text-white shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_50px_rgba(236,72,153,0.4)]'
              }`}
            >
              <AnimatePresence mode="wait">
                {isAdded ? (
                  <motion.div 
                    key="added"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className="flex items-center gap-2"
                  >
                    <Check className="w-5 h-5" /> Added to Cart
                  </motion.div>
                ) : (
                  <motion.div 
                    key="add"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    Add to Cart — ₹{product.price.toLocaleString('en-IN')}
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Store Info snippet */}
          {store && (
            <div className="mt-8 p-6 bg-black/40 border border-white/5 backdrop-blur-xl rounded-2xl flex items-center gap-6 hover:border-white/10 transition-colors group">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-black shrink-0 border border-white/10">
                <img src={store.image} alt={store.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-white mb-1 group-hover:text-primary transition-colors">{store.name}</h4>
                <p className="text-xs text-on-surface-variant font-medium flex items-center gap-1">
                   <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> {product.distance}
                </p>
              </div>
              <Link to={`/store/${store.id}`} className="text-[10px] font-bold tracking-widest uppercase text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors">
                View
              </Link>
            </div>
          )}
        </div>
      </div>
      
      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="mt-32 pt-16 border-t border-white/10">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="font-bold text-[12px] text-primary tracking-[0.3em] block mb-2 uppercase">Complete The Look</span>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white">Related Products</h2>
            </div>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-6 snap-x no-scrollbar">
            {relatedProducts.map(p => (
              <div key={p.id} className="snap-start shrink-0 w-[165px] sm:w-[190px] md:w-[230px]">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      )}


      <WhatsAppButton 
        phoneNumber="1234567890" 
        message={`Hi! I'm interested in the ${product.name} (${selectedSize}) by ${product.brand}.`} 
      />
    </motion.div>
  );
};

export default ProductDetailsPage;

