import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, 
  User, 
  Search, 
  Menu, 
  X, 
  Sun, 
  Moon,
  LogOut,
  Settings,
  Package,
  Heart
} from 'lucide-react';
import { useAppContext } from '../App';
import { viewMainCategories } from '@/api/categoryApi';
import { viewProduct } from "@/api/productApi";

const Navbar = () => {
  const { user, cart, darkMode, toggleDarkMode, logout, getCartItemsCount } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mainCategories , setMainCategories] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  useEffect(()=>{
    const FetchMainCategories = async ()=>{
       const res = await viewMainCategories();
       setMainCategories(res.categories);
    };
    FetchMainCategories();
    

    
  },[])
  useEffect(() => {
  const fetchProducts = async () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      const res = await viewProduct(
        null,
        null,
        null,
        null,
        null,
        null,
        searchQuery,
        1,
        6
      );

      setSearchResults(res.products || []);
      setShowResults(true);
    } catch (error) {
      console.error("Search error:", error);
    }
  };

  const delayDebounce = setTimeout(fetchProducts, 400);

  return () => clearTimeout(delayDebounce);
}, [searchQuery]);

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  };
  const WishListHandler = () => {
    navigate('/favorites');
  };

  const cartItemsCount = getCartItemsCount();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Mens', path: '/category/mens' },
    { name: 'Womens', path: '/category/womens' },
    { name: 'Kids', path: '/category/kids' },
    { name: 'Accessories', path: '/category/accessories' },
    { name: 'Shoes', path: '/category/shoes' }
  ];

  return (
    <motion.nav
  className={`sticky top-0 z-50 backdrop-blur-lg border-b ${
    darkMode
      ? "bg-gray-900/80 border-gray-800 text-white"
      : "bg-white/80 border-gray-100 text-black"
  }`}

      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div 
              className="w-8 h-8 bg-black rounded-lg flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-white font-bold text-sm">S</span>
            </motion.div>
            <span className="font-space-grotesk font-bold text-xl">Sarivo</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {mainCategories.map((link) => (
              <Link
  key={link._id}
  to={`/category/${link.slug}/${link._id}`}
  className={`font-medium transition-colors relative ${
    location.pathname === link.path
      ? darkMode
        ? "text-white"
        : "text-black"
      : darkMode
        ? "text-gray-300 hover:text-white"
        : "text-gray-600 hover:text-black"
  }`}
>
  {link.name}
</Link>
            ))}
          </div>

          <form onSubmit={handleSearch} className="hidden lg:flex items-center max-w-md mx-8 flex-1">
  <div className="relative w-full">
    
    <input
      type="text"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      onFocus={() => setShowResults(true)}
      placeholder="Search products..."
      className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-black"
    />

    <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />

    {/* SEARCH RESULTS DROPDOWN */}
    {showResults && searchResults.length > 0 && (
      <div className="absolute top-12 left-0 w-full bg-white shadow-lg rounded-lg border z-50 max-h-80 overflow-y-auto">
        
        {searchResults.map((product) => (
          <Link
            key={product._id}
            to={`/product/${product._id}`}
            onClick={() => {
              setSearchQuery("");
              setShowResults(false);
            }}
            className="flex items-center gap-3 p-3 hover:bg-gray-100 transition"
          >
            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-10 h-10 object-cover rounded"
            />

            <div className="flex-1">
              <p className="text-sm font-medium">{product.title}</p>
              <p className="text-xs text-gray-500">${product.price}</p>
            </div>
          </Link>
        ))}

      </div>
    )}

  </div>
</form>
          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            
            {/* Wishlist */}
            <motion.button
            onClick={WishListHandler}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Heart className="h-5 w-5 text-gray-600" />
              
            </motion.button>

            {/* Cart */}
            <Link to="/cart">
              <motion.button
                className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingCart className="h-5 w-5 text-gray-600" />
                {cartItemsCount > 0 && (
                  <motion.span
                    className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    {cartItemsCount}
                  </motion.span>
                )}
              </motion.button>
            </Link>

            {/* User Menu */}
            <div className="relative">
              <motion.button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <User className="h-5 w-5 text-gray-600" />
              </motion.button>

              <AnimatePresence>
                {isUserMenuOpen && (
                  <motion.div
                    className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {user ? (
                      <>
                        <div className="px-4 py-2 border-b border-gray-100">
                          <p className="font-medium text-sm">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                        <Link
                          to="/BuyerOrders"
                          className="flex items-center px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <Package className="h-4 w-4 mr-3" />
                          My Orders
                        </Link>
                        {user.role === 'admin' && (
                          <Link
                            to="/admin"
                            className="flex items-center px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <Settings className="h-4 w-4 mr-3" />
                            Admin Dashboard
                          </Link>
                        )}
                        {(user.role === 'seller' || user.role === 'admin') && (
                          <Link
                            to="/seller"
                            className="flex items-center px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <Settings className="h-4 w-4 mr-3" />
                            Seller Dashboard
                          </Link>
                        )}
                        <button
                          onClick={handleLogout}
                          className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-50 transition-colors text-red-600"
                        >
                          <LogOut className="h-4 w-4 mr-3" />
                          Logout
                        </button>
                      </>
                    ) : (
                      <Link
                        to="/auth"
                        className="flex items-center px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <User className="h-4 w-4 mr-3" />
                        Sign In / Register
                      </Link>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Toggle */}
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 text-gray-600" />
              ) : (
                <Menu className="h-5 w-5 text-gray-600" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden border-t border-gray-100 py-4"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                  <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                </div>
              </form>

              {/* Mobile Navigation Links */}
<div className="space-y-2">
  {mainCategories.map((link) => (
    <Link
      key={link._id}
      to={`/category/${link.slug}/${link._id}`}
      className={`block px-4 py-2 rounded-lg transition-colors ${
        location.pathname === `/category/${link.slug}/${link._id}`
          ? 'bg-black text-white'
          : 'text-gray-600 hover:bg-gray-50'
      }`}
      onClick={() => setIsMenuOpen(false)}
    >
      {link.name}
    </Link>
  ))}
</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;