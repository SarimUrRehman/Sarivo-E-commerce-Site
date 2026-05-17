import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Trash2, ArrowRight, ShoppingBag, ArrowLeft, Heart } from 'lucide-react';
import { getCart } from '@/api/cartApi';
import { deleteCartItem } from '@/api/cartApi';
import { applyPromotion } from '@/api/promotionApi';
import { useAppContext } from '@/App'; // if you have @ alias for src

import { updateCart , savePromoToCart } from '@/api/cartApi';




const CartPage = () => {
  const [cartId, setCartId] = useState("");
  const [cart , setCart] = useState([]);
  const [subTotal , setSubTotal] = useState(0);
  const [clearCart , setClearCart] = useState();
  const [PromoCode , setPromoCode] = useState("");
  const [DiscountAmount , setDiscountAmount] = useState(0);
  const [FinalPrice , setFinalPrice] = useState(0);
  const [promoError, setPromoError] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const { Acart, AsetCart, refreshCart } = useAppContext();

  useEffect(()=>{
    const fetchCart = async ()=>{
      try {
        const res = await getCart();
        
        console.log(res.findCart.items);
        setCart(res.findCart.items);
        
        setCartId(res.findCart._id);
        console.log(cartId);
        setSubTotal(res.findCart.subTotal);

      setPromoCode(res.findCart.promoCode || "");
      setDiscountAmount(res.findCart.discountAmount || 0);
      setFinalPrice(res.findCart.finalPrice || 0);

setPromoApplied(!!res.findCart.promoCode);

      } catch (error) {
        console.log(error);
      }
    }
    fetchCart();
  },[])

  const removeCartItem = async (productId, cartId) => {
  try {
    const res = await deleteCartItem(cartId, productId); 
    console.log("Deleted:", res);

    // Refresh cart immediately
    const updated = await getCart();
    console.log(updated.findCart.items);
    setCart(updated.findCart.items);
    setSubTotal(updated.findCart.subTotal);

    // ✅ If cart empty, clear promo
    if (updated.findCart.items.length === 0) {
      setPromoCode("");
      setDiscountAmount(0);
      setFinalPrice(0);
      setPromoApplied(false);

      
    }
    refreshCart();
  } catch (err) {
    console.log(err);
  }
};



  const updateCartItem = async (productId, newQuantity) => {
  try {
    const res = await updateCart(cartId , productId, newQuantity);
    console.log(res);

    const updated = await getCart();
    setCart(updated.findCart.items);
    setSubTotal(updated.findCart.subTotal);
    refreshCart();
  } catch (error) {
    console.log(error);
  }
};


  const handleQuantityChange = (productId, newQuantity) => {
  // Update locally first for instant UI response
  const updatedCart = cart.map(item => {
    if (item.productId._id === productId) {
      return { ...item, quantity: newQuantity };
    }
    return item;
  });

  setCart(updatedCart);

  
  if (newQuantity <= 0) {
    removeCartItem(productId, cartId);
  } else {
    updateCartItem(productId, newQuantity);
  }
};

   useEffect(() => {
  refreshCart();
}, []);

const handleApplyPromo = async () => {
  try {
    setPromoError("");

    const latestCart = await getCart();

    if (!latestCart.findCart.items.length) {
      setPromoError("Cart is empty");
      return;
    }

    const promoPayload = latestCart.findCart.items.map(item => ({
      productId: item.productId,
      categoryId: item.categoryId,
      sellerId: item.sellerId,
      price: item.price,
      quantity: item.quantity
    }));

    const res = await applyPromotion(
      promoPayload,
      PromoCode.toUpperCase()
    );

    // UI
    setDiscountAmount(res.discountAmount);
    setFinalPrice(res.finalprice);
    setPromoApplied(true);

    // ✅ SAVE IN CART (DB)
    await savePromoToCart({
  cartId,
  promoCode: PromoCode.toUpperCase(),
  discountAmount: res.discountAmount,
  finalPrice: res.finalprice

  
});
setPromoCode("");

  } catch (error) {
    setPromoError(
      error?.response?.data?.message || "Invalid promo code"
    );
    setPromoApplied(false);
  }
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
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5 }
    },
    exit: { 
      opacity: 0, 
      x: 20,
      transition: { duration: 0.3 }
    }
  };

  const total = subTotal;


  const shipping = total > 100 ? 0 : 9.99;
  const tax = total * 0.08; // 8% tax
  const finalTotal = total + shipping + tax;
  const finalPriceAfterPromo = (finalTotal - DiscountAmount).toFixed(2);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center py-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="mx-auto w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <ShoppingBag className="h-12 w-12 text-gray-400" />
            </motion.div>
            <h2 className="text-3xl font-bold font-space-grotesk text-gray-900 mb-4">
              Your cart is empty
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
              Looks like you haven't added any items to your cart yet. Start shopping and discover amazing products!
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/" className="btn-primary inline-flex items-center gap-3">
                <ArrowLeft className="h-5 w-5" />
                Continue Shopping
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold font-space-grotesk text-gray-900">Shopping Cart</h1>
              <p className="text-gray-600 mt-2">{cart.length} item{cart.length !== 1 ? 's' : ''} in your cart</p>
            </div>
            <Link 
              to="/" 
              className="text-gray-600 hover:text-gray-900 flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              Continue Shopping
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <motion.div 
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <AnimatePresence>
                {cart.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="p-6 border-b border-gray-100 last:border-b-0"
                    variants={itemVariants}
                    layout
                    exit="exit"
                  >
                    <div className="flex items-center gap-4">
                      {/* Product Image */}
                      <div className="relative">
                        <motion.img
                          src={item.productId?.imageUrl}
                          alt={item.productId?.title}
                          className="w-20 h-20 object-cover rounded-xl"
                          whileHover={{ scale: 1.05 }}
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg text-gray-900 truncate">
                              {item.productId?.title}
                            </h3>
                            <p className="text-sm text-gray-500 capitalize">{item.category}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-lg font-bold text-gray-900">
                                ${item.price}
                              </span>
                              {item.price && (
                                <span className="text-sm text-gray-500 line-through">
                                  ${item.price}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Wishlist Button */}
                          <motion.button
                            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Heart className="h-5 w-5" />
                          </motion.button>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-3">
                            <motion.button
                              onClick={() => handleQuantityChange(item.productId._id, item.quantity - 1)}

                              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Minus className="h-4 w-4" />
                            </motion.button>
                            
                            <span className="text-lg font-semibold px-4 py-1 bg-gray-50 rounded-lg min-w-[3rem] text-center">
                              {item.quantity}
                            </span>
                            
                            <motion.button
                              onClick={() => handleQuantityChange(item.productId._id, item.quantity + 1)}

                              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Plus className="h-4 w-4" />
                            </motion.button>
                          </div>

                          {/* Remove Button */}
                          <motion.button
                            onClick={() => removeCartItem(item.productId._id, cartId)}

                            className="flex items-center gap-2 text-red-500 hover:text-red-700 transition-colors text-sm font-medium"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Trash2 className="h-4 w-4" />
                            Remove
                          </motion.button>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="text-right">
                        <div className="text-xl font-bold text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                        {item.quantity > 1 && (
                          <div className="text-sm text-gray-500">
                            ${item.price} each
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div 
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold font-space-grotesk mb-6">Order Summary</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">${total.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      `$${shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>

                Promo Code
<div className="mt-4">
  <label className="text-sm font-medium text-gray-700">
    Promo Code
  </label>

  <div className="flex gap-2 mt-2">
    <input
      type="text"
      value={PromoCode}
      onChange={(e) => setPromoCode(e.target.value)}
      placeholder="Enter promo code"
      className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
    />

    <button
      onClick={handleApplyPromo}
      className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
    >
      Apply
    </button>
  </div>

  {promoApplied && (
    <p className="text-green-600 text-sm mt-2">
      Promo applied successfully
    </p>
  )}

  {promoError && (
    <p className="text-red-500 text-sm mt-2">
      {promoError}
    </p>
  )}
</div>

{/* Discount Row */}
{promoApplied && (
  <div className="flex justify-between text-green-600">
    <span>Discount</span>
    <span>- ${DiscountAmount.toFixed(2)}</span>
  </div>
)}



                
                {total < 100 && (
                  <div className="text-sm text-blue-600 bg-blue-50 p-3 rounded-lg">
                    Add ${(100 - total).toFixed(2)} more to get free shipping!
                  </div>
                )}

                

                {promoApplied && (
  <div className="border-t pt-4">
    <div className="flex justify-between items-center">
      <span className="text-lg font-bold">Total</span>
      <span className="text-2xl font-bold text-gray-900">
        ${finalPriceAfterPromo}
      </span>
    </div>
  </div>
)}


              </div>
              

              <motion.div className="mt-6 space-y-3">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link 
                    to="/checkout" 
                    className="w-full btn-primary justify-center group"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link 
                    to="/" 
                    className="w-full btn-secondary justify-center"
                  >
                    Continue Shopping
                  </Link>
                </motion.div>
              </motion.div>

              {/* Security Badge */}
              <div className="mt-6 text-center">
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  Secure checkout guaranteed
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Recommended Products */}
        <motion.div 
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold font-space-grotesk mb-6">You might also like</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* This would typically show recommended products */}
            <div className="text-center text-gray-500 py-8 col-span-full">
              <p>Recommended products will appear here</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CartPage;