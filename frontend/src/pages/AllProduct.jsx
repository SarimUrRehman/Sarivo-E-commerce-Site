import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShoppingBag, Heart, TrendingUp, Sparkles, Package, ArrowLeft, SlidersHorizontal, X } from 'lucide-react';
import { getHomepage } from '@/api/homepageApi';
import { addToCart } from '@/api/cartApi';
import { toggleFavorite } from '@/api/favApi';
import { useAppContext } from '@/App';

const SECTIONS = [
  { key: 'featured',  label: 'Featured',      icon: Sparkles,    color: 'from-violet-500 to-purple-600',  badge: 'badge-featured',  badgeLabel: 'Featured'    },
  { key: 'new',       label: 'New Arrivals',   icon: Package,     color: 'from-emerald-500 to-teal-600',   badge: 'badge-new',       badgeLabel: 'New'         },
  { key: 'trending',  label: 'Trending Now',   icon: TrendingUp,  color: 'from-orange-500 to-red-500',     badge: 'badge-trending',  badgeLabel: 'Trending'    },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: 'easeOut' } },
  exit:   { opacity: 0, y: -16, scale: 0.96, transition: { duration: 0.25 } },
};

export default function AllProductsPage() {
  const location = useLocation();
  const params   = new URLSearchParams(location.search);
  const initialSection = params.get('section') || 'featured';

  const [activeSection, setActiveSection] = useState(initialSection);
  const [homepage,      setHomepage]      = useState(null);
  const [loading,       setLoading]       = useState(true);
  const [favoriteProducts, setFavoriteProducts] = useState({});
  const [sortBy, setSortBy] = useState('default');
  const [showSort, setShowSort] = useState(false);

  const { refreshCart } = useAppContext();

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await getHomepage();
        setHomepage(res.homepage);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Sync section from URL search param when navigating back
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const s = p.get('section');
    if (s) setActiveSection(s);
  }, [location.search]);

  const handleToggleFavorite = async (e, product) => {
    e.preventDefault(); e.stopPropagation();
    try {
      const updatedFav = await toggleFavorite(product._id);
      setFavoriteProducts(prev => ({ ...prev, [product._id]: updatedFav.favorited }));
    } catch (err) { console.error(err); }
  };

  const handleAddToCart = async (e, product) => {
    e.preventDefault(); e.stopPropagation();
    try {
      await addToCart({
        productId:  product._id,
        sellerId:   product.sellerId,
        categoryId: product.categoryId,
        quantity:   1,
        price:      product.price,
      });
      refreshCart();
    } catch (err) { console.error(err); }
  };

  const getRawProducts = () => {
    if (!homepage) return [];
    const { featuredProducts = [], newArrivals = [], trendingNow = [] } = homepage;
    if (activeSection === 'featured') return featuredProducts;
    if (activeSection === 'new')      return newArrivals;
    if (activeSection === 'trending') return trendingNow;
    return [];
  };

  const getSortedProducts = () => {
    const arr = [...getRawProducts()];
    if (sortBy === 'price-asc')   return arr.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc')  return arr.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating')      return arr.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return arr;
  };

  const products = getSortedProducts();
  const section  = SECTIONS.find(s => s.key === activeSection);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <motion.div
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        >
          <motion.div
            className="w-12 h-12 rounded-full border-4 border-gray-200 border-t-black"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
          />
          <p className="text-gray-500 font-medium">Loading products…</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Top bar ─────────────────────────────────── */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Breadcrumb row */}
          <div className="flex items-center gap-3 py-3 border-b border-gray-100">
            <Link to="/" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-sm font-medium text-gray-900">All Products</span>
            <span className="text-gray-300">/</span>
            <span className="text-sm text-gray-500">{section?.label}</span>
          </div>

          {/* Section tabs */}
          <div className="flex items-center justify-between py-2">
            <div className="flex gap-1">
              {SECTIONS.map(s => {
                const Icon = s.icon;
                const active = s.key === activeSection;
                return (
                  <motion.button
                    key={s.key}
                    onClick={() => setActiveSection(s.key)}
                    className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      active ? 'text-white shadow-md' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {active && (
                      <motion.div
                        layoutId="active-tab-bg"
                        className={`absolute inset-0 bg-gradient-to-r ${s.color} rounded-xl`}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      {s.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Sort */}
            <div className="relative">
              <motion.button
                onClick={() => setShowSort(v => !v)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-medium transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Sort
              </motion.button>

              <AnimatePresence>
                {showSort && (
                  <motion.div
                    className="absolute right-0 top-12 bg-white border border-gray-200 rounded-2xl shadow-xl py-2 w-48 z-40"
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    {[
                      { value: 'default',    label: 'Default' },
                      { value: 'price-asc',  label: 'Price: Low → High' },
                      { value: 'price-desc', label: 'Price: High → Low' },
                      { value: 'rating',     label: 'Top Rated' },
                    ].map(opt => (
                      <button
                        key={opt.value}
                        onClick={() => { setSortBy(opt.value); setShowSort(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                          sortBy === opt.value
                            ? 'text-black font-semibold bg-gray-50'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* ── Hero banner for active section ─────────── */}
      <div className={`bg-gradient-to-r ${section?.color} py-10`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            key={activeSection + '-hero'}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4"
          >
            {section && <section.icon className="h-10 w-10 text-white/80" />}
            <div>
              <h1 className="text-3xl font-bold text-white">{section?.label}</h1>
              <p className="text-white/70 mt-1">
                {products.length} product{products.length !== 1 ? 's' : ''} found
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Product grid ────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          {products.length === 0 ? (
            <motion.div
              key="empty"
              className="flex flex-col items-center justify-center py-32 gap-4"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            >
              <Package className="h-16 w-16 text-gray-300" />
              <p className="text-xl text-gray-400 font-medium">No products here yet</p>
            </motion.div>
          ) : (
            <motion.div
              key={activeSection + sortBy}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
            >
              {products.map((product, index) => (
                <motion.div
                  key={product._id}
                  variants={itemVariants}
                  whileHover={{ y: -6 }}
                  layout
                >
                  <Link
                    to={`/product/${product._id}`}
                    className="block bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden group h-full"
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden">
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                      />

                      {/* Badge */}
                      <div className="absolute top-4 left-4">
                        {activeSection === 'trending' ? (
                          <span className="badge badge-trending">#{index + 1} Trending</span>
                        ) : activeSection === 'new' ? (
                          <span className="badge badge-new">New</span>
                        ) : (
                          <span className="badge badge-featured">Featured</span>
                        )}
                      </div>

                      {/* Wishlist overlay */}
                      <motion.button
                        onClick={(e) => handleToggleFavorite(e, product)}
                        className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Heart
                          className={`h-4 w-4 transition-colors ${
                            favoriteProducts[product._id]
                              ? 'fill-red-500 text-red-500'
                              : 'text-gray-500'
                          }`}
                        />
                      </motion.button>
                    </div>

                    {/* Info */}
                    <div className="p-5 flex flex-col gap-3">
                      {/* Title + rating */}
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-sm leading-snug line-clamp-2 group-hover:text-gray-600 transition-colors flex-1">
                          {product.title}
                        </h3>
                        <div className="flex items-center gap-1 shrink-0">
                          <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs font-medium text-gray-700">
                            {product.rating != null ? Number(product.rating).toFixed(1) : '0.0'}
                          </span>
                        </div>
                      </div>

                      {/* Price + CTA */}
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-xl font-bold text-gray-900">${product.price}</span>

                        <motion.button
                          onClick={(e) => handleAddToCart(e, product)}
                          className="flex items-center gap-2 btn-primary text-sm px-4 py-2"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ShoppingBag className="h-4 w-4" />
                          Add to Cart
                        </motion.button>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}