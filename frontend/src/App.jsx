import React, { useState, createContext, useContext, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ResetPassword } from './pages/ResetPasswordRoute';


import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductPage from './pages/productManagement/ProductPage';
import CartPage from './pages/CartPage';
import AuthPage from './pages/AuthPage';
import AdminDashboard from './admin/pages/AdminDashboard';
import SellerDashboard from './seller/pages/SellerDashboard';
import OrdersPage from './pages/OrdersPage';
import CheckoutPage from './pages/CheckoutPage';
import CategoryPage from './pages/CategoryPage';
import TransactionPage from './pages/TransactionPage';
import SellerRecentOrders from './seller/components/Overview/SellerRecentOrders';

// Pages
import GetBrandTable from './pages/brandManagement/getBrand';
import { AddBrandForm } from './pages/brandManagement/addBrand';
import { UpdateBrandForm } from './pages/brandManagement/updateBrand';
import { DeleteBrandPage } from './pages/brandManagement/deleteBrand';

// Category
import { AddCategoryForm } from './pages/categoryManagement/addCategory';
import { UpdateCategoryForm } from './pages/categoryManagement/updateCategory';
import { DeleteCategoryPage } from './pages/categoryManagement/deleteCategory';

// Product
import { AddProductForm } from './pages/productManagement/AddProduct';
import { UpdateProductForm } from './pages/productManagement/updateProduct';
import ViewProductform from './pages/productManagement/productTable';
import DeleteProductPage from './pages/productManagement/deleteProduct';
import UpdateUserPage from './pages/UserManagement/userUpdate';
// import ProductPage from './pages/productManagement/ProductPage';

// user management
import DeleteUser from './pages/UserManagement/DeleteAccount';
import UsersTable from './pages/UserManagement/userTable';
// order management
import OrdersList from './pages/OrderManagement/orderTable';
import OrderDetails from './pages/OrderManagement/orderDetail';
import UpdateOrder from './pages/OrderManagement/updateOrder';


// Home page management 

import HomePageList from './pages/HomePageManagement/HomePageList';
import CreateHomepage from './pages/HomePageManagement/CreateHomepage';
import UpdateHomepage from './pages/HomePageManagement/UpdateHomepage';

import PromotionsList from './pages/PromotionManagement/PromotionsList';
import UpdatePromotion from './pages/PromotionManagement/UpdatePromotion';
import CreatePromotion from './pages/PromotionManagement/CreatePromotion';
import DeletePromotion from './pages/PromotionManagement/DeletePromotion';
import TransactionList from './pages/TransactionManagement/TransactionList';
import AddTransaction from './pages/TransactionManagement/AddTransaction';
import UpdateTransaction from './pages/TransactionManagement/UpdateTransaction';
import DeleteTransaction from './pages/TransactionManagement/DeleteTransaction';

import OrderBySeller from './pages/OrderManagement/SellerOrdersList';
import SellerProductsGrid from './pages/productManagement/SellerProductsGrid';
import ProductDetailPage from './pages/productManagement/SellerViewDetail';

import ChatBotWidget from './pages/ChatBot/ChatBotWidget';
import { getCart } from './api/cartApi';

import FavoritesPage from './pages/Favorites';
import AllProduct from './pages/AllProduct';




// Context for global state management
const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

// Mock data
const mockProducts = [
  {
    id: '1',
    name: 'Premium Skincare Set',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e',
    category: 'Beauty',
    rating: 4.8,
    reviews: 124,
    description: 'Complete skincare routine with natural ingredients for glowing skin.',
    inStock: true,
    featured: true,
    trending: true,
    newArrival: false,
    sellerId: 'seller1'
  },
  {
    id: '2',
    name: 'Luxury Gold Watch',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.unsplash.com/photo-1623998021450-85c29c644e0d',
    category: 'Accessories',
    rating: 4.9,
    reviews: 89,
    description: 'Elegant gold mechanical watch with premium leather strap.',
    inStock: true,
    featured: true,
    trending: false,
    newArrival: true,
    sellerId: 'seller2'
  },
  {
    id: '3',
    name: 'Professional Camera',
    price: 1299.99,
    originalPrice: 1499.99,
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg',
    category: 'Electronics',
    rating: 4.7,
    reviews: 256,
    description: 'High-end DSLR camera perfect for professional photography.',
    inStock: true,
    featured: false,
    trending: true,
    newArrival: false,
    sellerId: 'seller1'
  },
  {
    id: '4',
    name: 'Red Nike Sneakers',
    price: 159.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
    category: 'Shoes',
    rating: 4.6,
    reviews: 342,
    description: 'Comfortable and stylish red sneakers perfect for daily wear.',
    inStock: true,
    featured: false,
    trending: false,
    newArrival: true,
    sellerId: 'seller3'
  },
  {
    id: '5',
    name: 'Leather Wallet',
    price: 49.99,
    originalPrice: 69.99,
    image: 'https://images.unsplash.com/photo-1660406734595-06458af8e5c5',
    category: 'Accessories',
    rating: 4.5,
    reviews: 78,
    description: 'Premium black leather wallet with multiple compartments.',
    inStock: true,
    featured: false,
    trending: true,
    newArrival: false,
    sellerId: 'seller2'
  },
  {
    id: '6',
    name: 'Minimalist Bottles Set',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd',
    category: 'Home',
    rating: 4.4,
    reviews: 156,
    description: 'Elegant minimalist bottle set for modern home decor.',
    inStock: true,
    featured: true,
    trending: false,
    newArrival: true,
    sellerId: 'seller1'
  }
];

const mockCategories = [
  { id: '1', name: 'Mens', slug: 'mens', image: 'https://images.pexels.com/photos/7552577/pexels-photo-7552577.jpeg' },
  { id: '2', name: 'Womens', slug: 'womens', image: 'https://images.pexels.com/photos/6169151/pexels-photo-6169151.jpeg' },
  { id: '3', name: 'Kids', slug: 'kids', image: 'https://images.pexels.com/photos/33482422/pexels-photo-33482422.jpeg' },
  { id: '4', name: 'Accessories', slug: 'accessories', image: 'https://images.unsplash.com/photo-1623998021450-85c29c644e0d' },
  { id: '5', name: 'Shoes', slug: 'shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff' }
];

function AppProvider({ children }) {
  // const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [products] = useState(mockProducts);
  const [categories] = useState(mockCategories);




const [user, setUser] = useState(() => {
  const storedUser = localStorage.getItem("user");
  return storedUser ? JSON.parse(storedUser) : null;
});

  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

const refreshCart = async () => {
    try {
      const res = await getCart();
      setCart(res.findCart.items || []);
    } catch (err) {
      console.error(err);
    }
  };

const getCartItemsCount = () => cart.reduce((sum, item) => sum + item.quantity, 0);



  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
  setUser(null);
  setCart([]);
  localStorage.removeItem("user");
};

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const contextValue = {
    user,
    cart,
    orders,
    darkMode,
    products,
    categories,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    getCartTotal,
    refreshCart,
    getCartItemsCount,
    login,
    logout,
    toggleDarkMode,
    setOrders
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className={darkMode ? 'dark' : ''}>
        {children}
      </div>
    </AppContext.Provider>
  );
}

// Protected Route component
const ProtectedRoute = ({ children, requireAdmin = false, requireSeller = false }) => {
  const { user } = useAppContext();
  
  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  
  if (requireAdmin && user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  
  if (requireSeller && user.role !== 'seller' && user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function App() {
  const { user } = useAppContext();
  return (
    
      <BrowserRouter>
        <div className="App min-h-screen bg-white text-black font-inter">
          <Navbar />
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/category/:slug/:id" element={<CategoryPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/shopbycategory/:id" element={<CategoryPage />} />



              {/* <Route path="/auth/forgot-password" element={<forgotPassword/>} /> */}
              <Route path="/auth/reset-password/:token" element={<ResetPassword />} />
              {/* Brand Management */}
              <Route path="/brand/:id" element={<UpdateBrandForm/>} />
              <Route path="/brand/delete/:id" element={<DeleteBrandPage/>} />


              {/* Category Management */}
              <Route path="/admin/category/add" element={<AddCategoryForm/>} />
              <Route path="/admin/category/get" element={<DeleteBrandPage/>} />
              <Route path="/admin/category/update/:id" element={<UpdateCategoryForm/>} />
              <Route path="/admin/catgeory/delete/:id" element={<DeleteCategoryPage/>} />


              {/* Product Management */}
              <Route path="/product/add" element={<AddProductForm/>} />
              <Route path="/admin/products/get" element={<ViewProductform/>} />
              
              
              <Route path="/products/:id" element={<UpdateProductForm/>} />
              <Route path="/products/delete/:id" element={<DeleteProductPage/>} />


              {/* seller product route  */}
              <Route path="/seller/products/get" element={<SellerProductsGrid/>} />
              <Route path="/seller/productsDetail/get/:id" element={<ProductDetailPage/>} />
              <Route path="/seller/product/edit/:id" element={<UpdateProductForm/>} />

              {/* User Management  */}
              <Route path="/admin/user/" element={<UsersTable/>} />
              <Route path="/admin/user/update/:id" element={<UpdateUserPage />} />
              <Route path="/admin/user/delete/:id" element={<DeleteUser/>} />


              {/* Order Management  */}
              <Route path="/admin/order/" element={<OrdersList/>} />
              <Route path="/admin/orderDetail/:id" element={<OrderDetails/>} />
              <Route path="/admin/order/update/:id" element={<UpdateOrder />} />
              <Route path="/admin/order/delete/:id" element={<DeleteUser/>} />

              <Route path="/seller/orderDetail/:id" element={<OrderDetails/>} />
              <Route path="/seller/order" element={<OrderBySeller/>} />


              {/* Home page configuration */}
              <Route path="/admin/homepage" element={<HomePageList />} />
              <Route path="/admin/homepage/create" element={<CreateHomepage />} />
              <Route path="/admin/homepage/update/:id" element={<UpdateHomepage />} />

              <Route path="/admin/promotions" element={<PromotionsList />} />
              <Route path="/admin/promotions/create" element={<CreatePromotion />} />
              <Route path="/admin/promotions/update/:id" element={<UpdatePromotion />} />
              <Route path="/admin/promotions/delete/:id" element={<DeletePromotion />} />


              <Route path="/admin/transactions" element={<TransactionList />} />
              <Route path="/admin/transactions/create" element={<AddTransaction />} />
              <Route path="/admin/transactions/update/:id" element={<UpdateTransaction />} />
              <Route path="/admin/transactions/delete/:id" element={<DeleteTransaction/>} />

              <Route path='/favorites' element={<FavoritesPage />} />
              <Route path="/products/all" element={<AllProduct/>} />


              <Route 
                path="/checkout" 
                element={
                  <ProtectedRoute>
                    <CheckoutPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/transaction/:orderId" 
                element={
                  <ProtectedRoute>
                    <TransactionPage/>
                  </ProtectedRoute>
                } 
              />
              <Route path="/orders/" element={<SellerRecentOrders />} />
              <Route 
                path="/buyerOrders" 
                element={
                  <ProtectedRoute>
                    <OrdersPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/seller" 
                element={
                  <ProtectedRoute requireSeller>
                    <SellerDashboard />
                  </ProtectedRoute>
                } 
                />
                <Route 
                path="/admin/brands" 
                element={
    <ProtectedRoute requireAdmin>
      <GetBrandTable />
    </ProtectedRoute>
  } 
/>

<Route 
  path="/admin/brands/add" 
  element={
    <ProtectedRoute requireAdmin>
      <AddBrandForm />
    </ProtectedRoute>
  } 
/>

<Route 
  path="/admin/brands/edit/:id" 
  element={
    <ProtectedRoute requireAdmin>
      <UpdateBrandForm />
    </ProtectedRoute>
  } 
/>

<Route 
  path="/admin/brands/delete/:id" 
  element={
    <ProtectedRoute requireAdmin>
      <DeleteBrandPage />
    </ProtectedRoute>
  } 
/>
</Routes>
          </AnimatePresence>
          <Footer />
          {/* Show ChatBot only if user is logged in */}
          {user && <ChatBotWidget />}
        </div>
      </BrowserRouter>
    
  );
}
export { AppProvider };
export default App;