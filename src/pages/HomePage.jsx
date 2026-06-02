import React, { useMemo } from 'react';
import { trendingProducts, collections, stores, allProducts } from '../data/dummyData';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import StoreCard from '../components/StoreCard';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Premium high-contrast entrance stagering definitions
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 1, 0.3, 1] // Custom cubic-bezier for responsive flows
    }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// Memoized carousel — beautifully staggered using container-level orchestration
const ProductCarousel = React.memo(({ title, products, subtitle }) => (
  <section className="py-10 md:py-16 max-w-[1440px] mx-auto px-4 md:px-8">
    <motion.div
      className="flex justify-between items-end mb-8"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div>
        {subtitle && (
          <span className="font-bold text-[11px] text-primary tracking-[0.3em] block mb-2 uppercase">
            {subtitle}
          </span>
        )}
        <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white">{title}</h2>
      </div>
      <div>
        <Link
          to="/search"
          className="text-[11px] font-bold tracking-widest text-on-surface-variant hover:text-white transition-colors border-b border-outline-variant pb-1"
        >
          VIEW ALL
        </Link>
      </div>
    </motion.div>

    <motion.div 
      className="flex overflow-x-auto gap-4 pb-6 no-scrollbar scroll-smooth snap-x"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
    >
      {products.map((product) => (
        <motion.div
          key={product.id}
          variants={itemVariants}
          className="snap-start shrink-0 w-[165px] sm:w-[190px] md:w-[230px]"
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  </section>
));

const HomePage = () => {
  const newArrivals = useMemo(
    () => allProducts.filter((p) => p.tag === 'New Arrival').slice(0, 8),
    []
  );
  const featuredStreetwear = useMemo(
    () =>
      allProducts
        .filter((p) => p.category === 'Hoodies' || p.category === 'T-Shirts')
        .slice(0, 8),
    []
  );
  const recommendedProducts = useMemo(
    () => allProducts.slice(0, 8),
    []
  );

  return (
    <>
      {/* ── LUXURY OBSIDIAN HERO SECTION ── */}
      <section className="relative h-screen w-full overflow-hidden flex items-center -mt-24 futuristic-bg">
        {/* Shifting liquid gradients & Blueprint Cyber Grid */}
        <div className="futuristic-mesh-grid" />
        
        {/* Deep ambient vignette shadows */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090a] via-transparent to-transparent pointer-events-none" />

        {/* Hero text content */}
        <div className="relative z-10 w-full px-4 md:px-8 max-w-[1440px] mx-auto flex justify-between items-center">
          <div className="max-w-2xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.span
                variants={fadeUp}
                className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] tracking-[0.3em] font-bold text-primary mb-6 border border-white/10 uppercase"
              >
                Est. 2024 Collection
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="font-black text-[56px] md:text-[96px] leading-[0.9] mb-8 tracking-tighter hero-text-3d text-white italic uppercase"
              >
                THE LOCAL
                <br />
                VIBE
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-base md:text-lg text-on-surface-variant/80 mb-10 max-w-lg leading-relaxed font-semibold"
              >
                Exclusive street drops and boutique treasures curated from the most innovative designers in your neighborhood.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4 sm:gap-6">
                <Link
                  to="/search"
                  className="bg-white text-black font-black uppercase tracking-[0.2em] text-[12px] sm:text-[13px] px-10 sm:px-12 py-5 rounded-xl hover:bg-primary hover:text-white transition-all active:scale-95 duration-200 shadow-xl shadow-white/5"
                >
                  Discover Shops
                </Link>
                <Link
                  to="/search"
                  className="glass-slab text-white font-black uppercase tracking-[0.2em] text-[12px] sm:text-[13px] px-10 sm:px-12 py-5 rounded-xl hover:bg-white/10 transition-all active:scale-95 duration-200"
                >
                  Learn More
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Side Futuristic Geometric Wireframe - Hardware accelerated, zero image load cost */}
          <div className="absolute right-[5%] top-[15%] w-[45%] h-[70%] hidden lg:flex items-center justify-center pointer-events-none z-0">
            <div className="relative w-96 h-96 float-anim">
              {/* Outer concentric glowing circle */}
              <div className="absolute inset-0 rounded-full border border-white/5 shadow-[0_0_50px_rgba(255,255,255,0.02)]" />
              <div className="absolute inset-4 rounded-full border border-white/10 border-dashed animate-spin [animation-duration:40s]" />
              
              {/* Inner high-contrast glowing elements */}
              <div className="absolute inset-12 rounded-full border-2 border-primary/20 shadow-[0_0_30px_rgba(236,72,153,0.08)] flex items-center justify-center">
                <div className="text-white/20 font-black text-sm tracking-[0.3em] uppercase">STITCH TECH</div>
              </div>
              
              {/* Crosshair accents */}
              <div className="absolute top-1/2 left-[-10px] right-[-10px] h-px bg-white/5" />
              <div className="absolute left-1/2 top-[-10px] bottom-[-10px] w-px bg-white/5" />
              
              {/* Micro tech notches */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-primary/40 rounded-full" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-primary/40 rounded-full" />
            </div>
          </div>
        </div>

        {/* Depth Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white">
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* ── CONTENT ── */}
      <div className="w-full relative z-10 bg-[#08090a]">
        <ProductCarousel
          title="Trending Nearby"
          products={trendingProducts}
          subtitle="Curated Selection"
        />

        <ProductCarousel
          title="New Arrivals"
          products={newArrivals}
          subtitle="Just Dropped"
        />

        {/* Collections Bento Grid */}
        <section className="py-16 md:py-24 max-w-[1440px] mx-auto px-4 md:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-2xl md:text-3xl font-black tracking-tight mb-12 text-white"
          >
            Collections
          </motion.h2>
          
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {collections.map((category) => (
              <motion.div
                key={category.id}
                variants={itemVariants}
                className={category.size === 'large' ? 'col-span-2 row-span-2' : ''}
              >
                <CategoryCard category={category} />
              </motion.div>
            ))}
          </motion.div>
        </section>

        <ProductCarousel
          title="Featured Picks"
          products={featuredStreetwear}
          subtitle="Editor's Pick"
        />

        {/* Nearby Stores Section */}
        <section className="py-16 sm:py-24 bg-black/30">
          <div className="max-w-[1440px] mx-auto px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4"
            >
              <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white">
                Nearby Stores
              </h2>
              <span className="text-on-surface-variant font-bold text-sm flex items-center gap-2 bg-white/5 px-4 py-2.5 rounded border border-white/10">
                <span className="material-symbols-outlined text-[18px]">near_me</span>
                DOWNTOWN DISTRICT
              </span>
            </motion.div>

            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              {stores.map((store) => (
                <motion.div key={store.id} variants={itemVariants}>
                  <StoreCard store={store} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <ProductCarousel
          title="Recommended For You"
          products={recommendedProducts}
          subtitle="Based On Your Style"
        />
      </div>
    </>
  );
};

export default HomePage;
