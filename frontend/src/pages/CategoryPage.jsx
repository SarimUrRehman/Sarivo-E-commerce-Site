import React, { useState, useEffect, useMemo } from 'react';

import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from "react-router-dom";
import { useAppContext } from '@/App';

import { 
  Filter, 
  Grid, 
  List, 
  Star, 
  ChevronDown,
  SlidersHorizontal,
  X,
  ShoppingBag,
  Search
} from 'lucide-react';

import { viewSubcategoriesByParent } from '@/api/categoryApi';
import { getProductsByCategories } from '@/api/productApi';
import { addToCart } from '@/api/cartApi';

const CategoryPage = () => {
  const { slug, id } = useParams();
  const { getCartItemsCount, refreshCart } = useAppContext();
  const cartItemsCount = getCartItemsCount();
  const location = useLocation();
const queryParams = new URLSearchParams(location.search);
const subFromUrl = queryParams.get("sub");

  
  
  // View & UI State
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [inStock, setInStock] = useState(false);
  
  // Data State
  const [SubCategory, setSubCategory] = useState([]);
  const [CategoryProducts, setCategoryProducts] = useState([]);
  const [category, setCategory] = useState(null);
  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState(null);
  const [availableBrands, setAvailableBrands] = useState([]);
  const [categoryIds, setCategoryIds] = useState([]);

//   useEffect(() => {
//   if (!subFromUrl) return;

//   // Only apply if sub exists in current subcategory list
//   const exists = SubCategory.some(sub => sub._id === subFromUrl);

//   if (exists) {
//     setSelectedSubCategoryId(subFromUrl);
//     setCategoryIds([subFromUrl]);
//   }
// }, [subFromUrl, SubCategory]);

  // Fetch category data and products
  useEffect(() => {
  const fetchSubCategories = async () => {
    try {
      const subRes = await viewSubcategoriesByParent(id);
      const subcategories = subRes.subcategories || [];
      setSubCategory(subcategories);
      
      const ids = subcategories.map(sub => sub._id);
      console.log(ids);
      // setSelectedSubCategoryId(null);
      // setCategoryIds(ids);
      // ✅ If user came with ?sub= then filter only that
      if (subFromUrl) {
        setSelectedSubCategoryId(subFromUrl);
        setCategoryIds([subFromUrl]);
      } 
      // ✅ otherwise show all products of parent
      else {
        setSelectedSubCategoryId(null);
        setCategoryIds(ids);
      }
    } catch (err) {
      console.error(err);
    }
  };

  fetchSubCategories();
}, [id]);

useEffect(() => {
  if (categoryIds.length === 0) return;

  const fetchProducts = async () => {
    try {
      const res = await getProductsByCategories(categoryIds, {
        search: searchQuery,
        minPrice: priceRange[0],
        maxPrice: priceRange[1],
        sortBy,
        sortOrder: sortBy.includes('price') ? 'asc' : 'desc'
      });

      const products = res.products || [];
      setCategoryProducts(products);

      

      const prices = products.map(p => p.price);
      const max = prices.length ? Math.max(...prices) : 10000;
      setMaxPrice(Math.ceil(max));

    } catch (error) {
      console.error("Error fetching filtered products:", error);
    }
  };

  fetchProducts();
}, [
  categoryIds,
  searchQuery,
  priceRange,
  sortBy
]);


  const SubCategoryHandler = (subId) => {
  if (selectedSubCategoryId === subId) {
    setSelectedSubCategoryId(null);
    setCategoryIds(SubCategory.map(s => s._id));
  } else {
    setSelectedSubCategoryId(subId);
    setCategoryIds([subId]);
  }
};


  
  // Add to cart handler
  const AddtoCart = async (product) => {
    try {
      const payload = {
        productId: product._id,
        sellerId: product.sellerId,
        categoryId: product.categoryId,
        quantity: 1,
        price: product.price
      };
      
      const res = await addToCart(payload);
      alert('Product added successfully');
      refreshCart();
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add product to cart');
    }
  };

  // Filter handlers
  const handleRatingFilter = (rating) => {
    setSelectedRatings(prev => 
      prev.includes(rating) 
        ? prev.filter(r => r !== rating)
        : [...prev, rating]
    );
  };

  

  const clearAllFilters = () => {
    setSearchQuery('');
    setPriceRange([0, maxPrice]);
    setSelectedRatings([]);
    setSelectedBrands([]);
    setInStock(false);
    setSortBy('featured');
  };

  const activeFilterCount = () => {
    let count = 0;
    if (searchQuery.trim()) count++;
    if (priceRange[0] > 0 || priceRange[1] < maxPrice) count++;
    if (selectedRatings.length > 0) count++;
    if (selectedBrands.length > 0) count++;
    if (inStock) count++;
    return count;
  };

  const getCategoryTitle = () => {
  if (slug === 'new-arrivals') return 'New Arrivals';
  if (slug === 'trending') return 'Trending Now';
  if (slug === 'featured') return 'Featured Products';

  // Safe fallback
  if (category?.name) return category.name;

  if (slug && typeof slug === "string") {
    return slug.charAt(0).toUpperCase() + slug.slice(1);
  }

  return "Products"; // default fallback if nothing exists
};

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <motion.nav 
          className="flex items-center gap-2 text-sm text-gray-500 mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link to="/" className="hover:text-gray-900 transition-colors">Home</Link>
          <span>/</span>
          <span className="text-gray-900">{getCategoryTitle()}</span>
        </motion.nav>

        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold font-space-grotesk text-gray-900 mb-4">
            {getCategoryTitle()}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            {slug === 'new-arrivals' && 'Discover the latest additions to our collection. Fresh styles and innovative designs just for you.'}
            {slug === 'trending' && 'See what everyone\'s talking about. The most popular products right now.'}
            {slug === 'featured' && 'Our handpicked selection of premium products that represent the best we offer.'}
            {slug === 'mens' && 'Stylish and comfortable products designed for the modern man.'}
            {slug === 'womens' && 'Elegant and trendy items curated for the sophisticated woman.'}
            {slug === 'kids' && 'Fun and safe products perfect for children of all ages.'}
            {slug === 'accessories' && 'Complete your look with our premium accessories collection.'}
            {slug === 'shoes' && 'Step out in style with our comfortable and fashionable footwear.'}
          </p>
        </motion.div>

        {/* Sub Category Section */}
        {SubCategory.length > 0 && (
          <section className="py-12 bg-white rounded-2xl shadow-sm border border-gray-100 mb-8">
            <div className="px-6">
              <motion.div 
                className="text-center mb-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold font-space-grotesk mb-2">Sub Categories</h2>
                <p className="text-base text-gray-600 max-w-2xl mx-auto">
                  Find exactly what you're looking for in our carefully curated categories
                </p>
              </motion.div>

              <motion.div 
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
                variants={containerVariants}
  initial="hidden"
  animate="visible"
              >
                {SubCategory.map((category) => (
                  category.categoryType === 'sub' && (
                    <motion.div 
                      key={category._id} 
                      variants={itemVariants}
                      onClick={() => SubCategoryHandler(category._id)}
                      className="cursor-pointer"
                    >
                      <motion.div
  className={`relative overflow-hidden rounded-xl bg-white shadow-md border border-gray-200 hover:border-gray-400 transition-all cursor-pointer ${
    selectedSubCategoryId === category._id
      ? 'border-gray-200 hover:border-gray-400'
      : ''
  }`}
  whileHover={{ scale: 1.03 }}
  transition={{ duration: 0.2 }}
>


                        <img
                          src={category.imageUrl}
                          alt={category.name}
                          className="w-full h-32 object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                        <div className="absolute bottom-2 left-2 right-2 text-center">
                          <h3 className="font-semibold text-sm text-white drop-shadow-lg">
                            {category.name}
                          </h3>
                        </div>

                        
                      </motion.div>
                    </motion.div>
                  )
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* Search Bar */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products by name, description, or brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Controls */}
        <motion.div 
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors relative"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFilterCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-semibold">
                  {activeFilterCount()}
                </span>
              )}
            </button>
            
            <div className="text-sm text-gray-600">
              <span className="font-semibold">{CategoryProducts.length}</span> product{CategoryProducts.length !== 1 ? 's' : ''} found
            </div>

            {activeFilterCount() > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            {/* Sort Dropdown */}
            <div className="relative flex-1 md:flex-initial">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent w-full"
              >
                
                <option value="price">Price: Low to High</option>
                <option value="newest">Newest</option>
                <option value="title">Featured</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
            </div>

            {/* View Toggle */}
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Active Filters Display */}
        {activeFilterCount() > 0 && (
          <motion.div 
            className="flex flex-wrap gap-2 mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {searchQuery && (
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-sm rounded-full">
                Search: "{searchQuery}"
                <button onClick={() => setSearchQuery('')}>
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            {(priceRange[0] > 0 || priceRange[1] < maxPrice) && (
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-sm rounded-full">
                ${priceRange[0]} - ${priceRange[1]}
                <button onClick={() => setPriceRange([0, maxPrice])}>
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            {selectedRatings.map(rating => (
              <span key={rating} className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-sm rounded-full">
                {rating}+ Stars
                <button onClick={() => handleRatingFilter(rating)}>
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            {selectedBrands.map(brand => (
              <span key={brand} className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-sm rounded-full">
                {brand}
                <button onClick={() => handleBrandFilter(brand)}>
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            {inStock && (
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-sm rounded-full">
                In Stock Only
                <button onClick={() => setInStock(false)}>
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
          </motion.div>
        )}

        {/* Products Grid */}
        <motion.div 
          className={viewMode === 'grid' 
            ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6"
            : "flex flex-col gap-4"}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {CategoryProducts.length > 0 ? (
            CategoryProducts.map((product) => (
              <motion.div key={product._id} variants={itemVariants}>
                <Link 
                  to={`/product/${product._id}`} 
                  className="block group bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  {/* Product Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                    />

                    {product.newArrival && (
                      <span className="absolute top-2 left-2 bg-black text-white px-3 py-1 text-xs rounded-full font-semibold">
                        New
                      </span>
                    )}

                    {product.trending && (
                      <span className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 text-xs rounded-full font-semibold">
                        Hot
                      </span>
                    )}

                    {product.stock <= 0 && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">Out of Stock</span>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{product.title}</h3>
                        {product.brand && (
                          <p className="text-xs text-gray-500 mt-1">{product.brand}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-1 ml-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">
                          {product.rating !== undefined && product.rating !== null
                            ? Number(product.rating).toFixed(1)
                            : "0.0"}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-500 text-sm line-clamp-2 mb-3">{product.description}</p>

                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-black">${product.price}</span>

                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          if (product) {
                            AddtoCart(product);
                          }
                        }}
                        // disabled={product.stock <= 0}
                        className={`p-2 rounded-lg transition-colors ${
                          product.stock <= 0
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-black text-white hover:bg-gray-800'
                        }`}
                      >
                        <ShoppingBag size={18} />
                      </button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))
          ) : (
            <div className="text-center w-full col-span-full py-20">
              <p className="text-gray-600 text-lg mb-4">No products found matching your criteria.</p>
              {activeFilterCount() > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="btn-primary"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          )}
        </motion.div>

        {/* Filter Sidebar */}
        <AnimatePresence>
          {isFilterOpen && (
            <>
              <motion.div 
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsFilterOpen(false)}
              />
              <motion.div 
                className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 overflow-y-auto"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6 sticky top-0 bg-white pb-4 border-b">
                    <h3 className="text-xl font-bold">Filters</h3>
                    <button
                      onClick={() => setIsFilterOpen(false)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Price Range */}
                  <div className="mb-8">
                    <h4 className="font-semibold mb-4 text-gray-900">Price Range</h4>
                    <div className="space-y-4">
                      <input
                        type="range"
                        min="0"
                        max={maxPrice}
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full accent-black"
                      />
                      <div className="flex items-center gap-3">
                        <div className="flex-1">
                          <label className="text-xs text-gray-500 block mb-1">Min</label>
                          <input
                            type="number"
                            value={priceRange[0]}
                            onChange={(e) => setPriceRange([Math.max(0, parseInt(e.target.value) || 0), priceRange[1]])}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                            min="0"
                            max={priceRange[1]}
                          />
                        </div>
                        <span className="text-gray-400 mt-6">-</span>
                        <div className="flex-1">
                          <label className="text-xs text-gray-500 block mb-1">Max</label>
                          <input
                            type="number"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([priceRange[0], Math.min(maxPrice, parseInt(e.target.value) || maxPrice)])}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                            min={priceRange[0]}
                            max={maxPrice}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Rating Filter */}
                  <div className="mb-8">
                    <h4 className="font-semibold mb-4 text-gray-900">Customer Rating</h4>
                    <div className="space-y-3">
                      {[4, 3, 2, 1].map((rating) => (
                        <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={selectedRatings.includes(rating)}
                            onChange={() => handleRatingFilter(rating)}
                            className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black"
                          />
                          <div className="flex items-center gap-2">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`h-4 w-4 ${
                                i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                              }`} />
                            ))}
                            <span className="text-sm text-gray-600 group-hover:text-gray-900">& Up</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Brand Filter */}
                  {availableBrands.length > 0 && (
                    <div className="mb-8">
                      <h4 className="font-semibold mb-4 text-gray-900">Brands</h4>
                      <div className="space-y-3 max-h-48 overflow-y-auto">
                        {availableBrands.map((brand) => (
                          <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                            <input
                              type="checkbox"
                              checked={selectedBrands.includes(brand)}
                              onChange={() => handleBrandFilter(brand)}
                              className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black"
                            />
                            <span className="text-sm text-gray-700 group-hover:text-gray-900">{brand}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Stock Filter */}
                  <div className="mb-8">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={inStock}
                        onChange={(e) => setInStock(e.target.checked)}
                        className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black"
                      />
                      <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                        Show In Stock Items Only
                      </span>
                    </label>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3 sticky bottom-0 bg-white pt-4 border-t">
                    <button
                      onClick={clearAllFilters}
                      className="w-full py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                    >
                      Clear All Filters
                    </button>

                    <button
                      onClick={() => setIsFilterOpen(false)}
                      className="w-full py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                    >
                      Show {CategoryProducts.length} Product{CategoryProducts.length !== 1 ? 's' : ''}
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CategoryPage;