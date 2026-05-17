import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus, Minus } from 'lucide-react';
import { getUserFavorites } from '@/api/favApi';
import { addToCart } from '@/api/cartApi';
import { useAppContext } from '@/App';
import { motion } from 'framer-motion';
import { removeFavorite } from '@/api/favApi';


const FavoritesPage = () => {
  const { cartItemsCount, refreshCart } = useAppContext();
  const [favorites, setFavorites] = useState([]);
  const [quantities, setQuantities] = useState({}); 

  const AddtoCart = async (product)=>{
      try {
        console.log("PRODUCT RECEIVED:", product);
    
  const payload = {
  productId: product.productId._id,
  sellerId: product.productId.sellerId,
  categoryId: product.productId.categoryId,
  quantity: quantities[product.productId._id] || 1,
  price: product.productId.price
};
        console.log(payload);
        const res = await addToCart(payload);
        console.log(res);
        
        alert('Product added successfully');
        refreshCart(); 
        refreshCart();
      } catch (error) {
        console.log(error);
      }
    }
    

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const res = await getUserFavorites();
        console.log("Fetched favorites:", res);
        setFavorites(res);
        
        // Initialize quantities
        const initialQty = {};
        res.forEach(product => {
          initialQty[product._id] = 1;
        });
        setQuantities(initialQty);
      } catch (error) {
        console.error("Failed to fetch favorites:", error);
      }
    };
    fetchFavorites();
  }, []);

  const handleQuantityChange = (productId, delta) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta)
    }));
  };

  
  if (!favorites || favorites.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold">No favorite products found.</h2>
      </div>
    );
  }

  const handleRemoveFavorite = async (favoriteId) => {
  try {
    const res = await removeFavorite(favoriteId);
    console.log("Favorite removed successfully" , res);

    // remove from UI instantly
    setFavorites((prev) =>
      prev.filter((item) => item._id !== favoriteId)
    );

  } catch (error) {
    console.error("Remove favorite failed:", error);
  }
};

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-6">Your Favorites</h1>

        {/* Horizontal scroll container */}
        <div className="flex space-x-6 overflow-x-auto pb-4">
          {favorites.map((product) => (
            <div 
              key={product._id} 
              className="flex-shrink-0 w-64 border rounded-2xl p-4 flex flex-col"
            >
              

              {/* Product Image */}
              <Link to={`/product/${product._id}`}>
                <div className="aspect-square overflow-hidden rounded-2xl bg-gray-100 mb-4">
                  <img 
                    src={product?.productId?.imageUrl} 
                    alt={product.title} 
                    className="w-full h-full object-cover" 
                  />
                </div>
              </Link>

              {/* Product Details */}
              <div className="flex-1 flex flex-col">
                <Link to={`/product/${product._id}`}>
                  <h2 className="text-lg font-semibold truncate">{product?.productId?.title}</h2>
                </Link>
                

                {/* Favorite icon */}
              <div className="flex justify-end mb-2">
                <button
  onClick={(e) => {
    e.preventDefault();
    e.stopPropagation();
    handleRemoveFavorite(product._id);
  }}
>
  <Heart className="h-6 w-6 fill-red-500 text-red-500 hover:scale-110 transition" />
</button>
              </div>
                <p className="text-gray-600 mt-1 mb-2">${product?.productId?.price}</p>

                {/* Quantity selector */}
                <div className="flex items-center gap-3 mb-3">
                  <button 
                    onClick={() => handleQuantityChange(product._id, -1)}
                    className="w-8 h-8 rounded-full border flex items-center justify-center hover:border-gray-400"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-3 py-1 border rounded-lg">{quantities[product._id]}</span>
                  <button 
                    onClick={() => handleQuantityChange(product._id, 1)}
                    className="w-8 h-8 rounded-full border flex items-center justify-center hover:border-gray-400"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <motion.button
  onClick={(e) => {
    e.preventDefault();
    e.stopPropagation();
    AddtoCart(product);
  }}
  className="relative mt-auto btn-primary w-full text-center py-2 rounded-lg"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Add to Cart - ${(product?.productId?.price * quantities[product._id]).toFixed(2)}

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
                
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FavoritesPage;