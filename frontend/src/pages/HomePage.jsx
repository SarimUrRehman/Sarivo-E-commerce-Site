import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, TrendingUp, Sparkles, ShoppingBag , Heart, LogOut } from 'lucide-react';
import { getHomepage } from '@/api/homepageApi';
import { addToCart } from '@/api/cartApi';
import { toggleFavorite } from '@/api/favApi';

import { useNavigate } from 'react-router-dom'; 

import { useAppContext } from '@/App';


const HomePage = () => {
  const [homepage, setHomepage] = useState(null);
  const [loading, setLoading] = useState(true);
  const { getCartItemsCount, refreshCart } = useAppContext();
  const cartItemsCount = getCartItemsCount();
  
 
const [favoriteProducts, setFavoriteProducts] = useState({}); 

// helper to toggle favorite
const handleToggleFavorite = async (e, product) => {
  e.preventDefault();
  e.stopPropagation();

  try {
    const updatedFav = await toggleFavorite(product._id);
    console.log(updatedFav);
    setFavoriteProducts((prev) => ({
      ...prev,
      [product._id]: updatedFav.favorited  // returned from API
    }));
  } catch (error) {
    console.error("Error toggling favorite:", error);
  }
};

const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
};

  

  useEffect(() => {
    const fetchHomePage = async () => {
      try {
        setLoading(true);
        const res = await getHomepage();
        setHomepage(res.homepage);
      } catch (error) {
        console.error("Error fetching homepage:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHomePage();
  }, []);

  const AddtoCart = async (product)=>{
    try {
      console.log("PRODUCT RECEIVED:", product);
  
      const payload = {
        productId: product._id,
        sellerId: product.sellerId,
        categoryId: product.categoryId,
        quantity: 1,
        price: product.price
      }
      console.log(payload);
      const res = await addToCart(payload);
      console.log(res);
      
      
      refreshCart();
    } catch (error) {
      console.log(error);
    }
  }
  

  const heroVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!homepage) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">No homepage data available</div>
      </div>
    );
  }

  const { banners = [], featuredProducts = [], featuredCategories = [], featuredSellers = [], newArrivals = [], trendingNow = [] } = homepage;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-100/20 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="space-y-8"
              variants={heroVariants}
              initial="hidden"
              animate="visible"
            >
              <div className="space-y-6">
                <motion.div 
                  className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-sm font-medium"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <Sparkles className="h-4 w-4" />
                  New Collection 2025
                </motion.div>
                
                <h1 className="text-5xl lg:text-7xl font-bold font-space-grotesk leading-tight">
                  Discover Your
                  <span className="block bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                    Perfect Style
                  </span>
                </h1>
                
                <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
                  Explore our curated collection of premium products designed for the modern lifestyle. Quality meets affordability.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button
  onClick={() => scrollToSection("new-arrivals")}
  className="btn-primary group inline-flex items-center gap-3"
>
  Shop New Arrivals
  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
</button>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button
  onClick={() => scrollToSection("trending")}
  className="btn-secondary group inline-flex items-center gap-3"
>
  View Trending
  <TrendingUp className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
</button>
                </motion.div>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">10K+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">500+</div>
                  <div className="text-sm text-gray-600">Premium Products</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">4.9★</div>
                  <div className="text-sm text-gray-600">Average Rating</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="relative">
                <motion.img
                  src={(banners[0]?.imageUrl) || 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e'}
                  alt="Hero Product"
                  className="w-full h-[600px] object-cover rounded-3xl shadow-2xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>
                
                {/* Floating Product Card */}
                {featuredProducts[0] && (
                  <motion.div 
                    className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-lg rounded-2xl p-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                  >
                    <h3 className="font-semibold text-lg mb-2">{featuredProducts[0]?.title}</h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="text-2xl font-bold">${featuredProducts[0]?.price}</span>
                      </div>
                      <motion.button
                        onClick={() => addToCart(featuredProducts[0])}
                        className="btn-primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Add to Cart
                        
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

     {/* Featured Products Section */}
{featuredProducts.length > 0 && (
  console.log("featuredProduct",featuredProducts ),
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Section Header */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-bold font-space-grotesk mb-4">
          Featured Products
        </h2>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Handpicked products that represent the best of what we offer
        </p>
      </motion.div>

      {/* Products Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {featuredProducts.slice(0, 3).map((product) => (
          <motion.div
            key={product._id}
            variants={itemVariants}
            whileHover={{ y: -8 }}
          >
            <Link
              to={`/product/${product._id}`}
              className="block bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden group"
            >

              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute top-4 left-4">
                  <span className="badge badge-featured">
                    Featured
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">

                {/* Title + Rating */}
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-gray-600 transition-colors">
                    {product.title}
                  </h3>

                  <div className="flex items-center gap-1 ml-2">
  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
  <span className="text-sm font-medium">
    {product.rating !== undefined && product.rating !== null
      ? Number(product.rating).toFixed(1)
      : "0.0"}
  </span>
</div>
                </div>

                {/* Price + Actions */}
                <div className="flex items-center justify-between">

                  <span className="text-xl font-bold">
                    ${product.price}
                  </span>

                  <div className="flex items-center gap-2">

                    {/* Add to Cart */}
                    <motion.button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        AddtoCart(product);
                      }}
                      className="btn-primary text-sm px-4 py-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Add to Cart
                    </motion.button>

                    {/* Wishlist */}
                    <motion.button
                      onClick={(e) => handleToggleFavorite(e, product)}
                      className="p-2 rounded-full transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Heart
                        className={`h-5 w-5 transition-colors ${
                          favoriteProducts[product._id]
                            ? "fill-red-500 text-red-500"
                            : "text-gray-400"
                        }`}
                      />
                    </motion.button>

                  </div>

                </div>

              </div>

            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom Button */}
      <motion.div
        className="text-center mt-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        viewport={{ once: true }}
      >
        <Link to="/products/all?section=featured" className="btn-secondary">
  View All Products <ArrowRight className="h-5 w-5 ml-2" />
</Link>
      </motion.div>

    </div>
  </section>
)}

      {/* Shop by Category Section */}
      {featuredCategories.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold font-space-grotesk mb-4">Shop by Category</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Find exactly what you're looking for in our carefully curated categories
              </p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-2 lg:grid-cols-5 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {featuredCategories.map((category) => (
                console.log("category", category),
                <motion.div key={category._id} variants={itemVariants}>
                  <Link to={`/shopbycategory/${category.parentCategory}?sub=${category._id}`}>


                    <motion.div 
                      className="relative overflow-hidden rounded-2xl bg-white shadow-lg"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img
                        src={category.imageUrl}
                        alt={category.name}
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4 text-center">
                        <h3 className="font-semibold text-lg text-white">{category.name}</h3>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* New Arrivals Section */}
{newArrivals.length > 0 && (
  <section id="new-arrivals" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Section Header */}
      <motion.div
        className="flex items-center justify-between mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div>
          <h2 className="text-4xl font-bold font-space-grotesk mb-4">
            New Arrivals
          </h2>
          <p className="text-lg text-gray-600">
            Fresh styles just landed. Be the first to get them.
          </p>
        </div>

        <Link to="/products/all?section=new" className="btn-secondary">
        View All <ArrowRight className="h-5 w-5 ml-2" />
      </Link>
      </motion.div>

      {/* Products Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {newArrivals.slice(0, 4).map((product) => (
          <motion.div
            key={product._id}
            variants={itemVariants}
            whileHover={{ y: -6 }}
          >
            <Link
              to={`/product/${product._id}`}
              className="block bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden group"
            >

              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute top-4 left-4">
                  <span className="badge badge-new">New</span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">

                {/* Title + Rating */}
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-gray-600 transition-colors">
                    {product.title}
                  </h3>
                  

                  <div className="flex items-center gap-1 ml-2">
  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
  <span className="text-sm font-medium">
    {product.rating !== undefined && product.rating !== null
      ? Number(product.rating).toFixed(1)
      : "0.0"}
  </span>
</div>
                </div>

                {/* Price + Buttons */}
                <div className="flex items-center justify-between">

                  <span className="text-lg font-bold">
                    ${product.price}
                  </span>

                  <div className="flex items-center gap-2">

                    {/* Add to Cart */}
                    <motion.button
                      onClick={(e) => {
                        e.preventDefault();
                        AddtoCart(product);
                      }}
                      className="btn-primary text-sm px-3 py-1"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ShoppingBag className="h-4 w-4" />
                    </motion.button>

                    {/* Wishlist */}
                    <motion.button
                      onClick={(e) => handleToggleFavorite(e, product)}
                      className="p-2 rounded-full transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Heart
                        className={`h-5 w-5 transition-colors ${
                          favoriteProducts[product._id]
                            ? "fill-red-500 text-red-500"
                            : "text-gray-400"
                        }`}
                      />
                    </motion.button>

                  </div>
                </div>

              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

    </div>
  </section>
)}
      {/* Trending Now Section */}
      {trendingNow.length > 0 && (
        console.log("trendingNow:", trendingNow),
        <section id='trending' className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="flex items-center justify-between mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div>
                <h2 className="text-4xl font-bold font-space-grotesk mb-4 flex items-center gap-3">
                  <TrendingUp className="h-8 w-8 text-orange-500" />
                  Trending Now
                </h2>
                <p className="text-lg text-gray-600">
                  What everyone's buying this week
                </p>
              </div>
            <Link to="/products/all?section=trending" className="btn-secondary">
            View All <ArrowRight className="h-5 w-5 ml-2" />
          </Link>
            </motion.div>

            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              
              {trendingNow.slice(0, 3).map((product, index) => (
                <motion.div 
                  key={product._id} 
                  className="product-card group"
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                >
                <Link
    to={`/product/${product._id}`}
    className="block product-card group bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
  >
                  <div className="relative overflow-hidden">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="badge badge-trending">#{index + 1} Trending</span>
                    </div>
                  </div>

                  <div className="p-6">

                {/* Title + Rating */}
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-gray-600 transition-colors">
                    {product.title}
                  </h3>

                  <div className="flex items-center gap-1 ml-2">
  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
  <span className="text-sm font-medium">
    {product.rating !== undefined && product.rating !== null
      ? Number(product.rating).toFixed(1)
      : "0.0"}
  </span>
</div>
                </div>

                {/* Price + Actions */}
                <div className="flex items-center justify-between">

                  <span className="text-xl font-bold">
                    ${product.price}
                  </span>

                  <div className="flex items-center gap-2">

                    {/* Add to Cart */}
                    <motion.button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        AddtoCart(product);
                      }}
                      className="btn-primary text-sm px-4 py-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Add to Cart
                    </motion.button>

                    {/* Wishlist */}
                    <motion.button
                      onClick={(e) => handleToggleFavorite(e, product)}
                      className="p-2 rounded-full transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Heart
                        className={`h-5 w-5 transition-colors ${
                          favoriteProducts[product._id]
                            ? "fill-red-500 text-red-500"
                            : "text-gray-400"
                        }`}
                      />
                    </motion.button>

                  </div>

                </div>

              </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold font-space-grotesk mb-6">
              Ready to Upgrade Your Style?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who have transformed their wardrobes with our premium collection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                
                  to="/products" 
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
                >
                  Start Shopping
                  <ArrowRight className="h-6 w-6" />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <button
    onClick={handleLogout}
    className="inline-flex items-center gap-3 px-8 py-4 border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-black transition-colors"
  >
                  Create Account
                  <Sparkles className="h-6 w-6" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;