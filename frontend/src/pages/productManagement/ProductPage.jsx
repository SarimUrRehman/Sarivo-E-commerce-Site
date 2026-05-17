import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Star, 
  Heart, 
  Share2, 
  Plus, 
  Minus, 
  ArrowLeft,
  Truck,
  Shield,
  RotateCcw,
  Check
} from 'lucide-react';
import { useAppContext } from '../../App';
import { getProductById , giveProductRating } from '@/api/productApi';
import { addToCart } from '@/api/cartApi';

const staticFeatures = [
  'Premium quality materials',
  'Carefully crafted design',
  '30-day money back guarantee',
  'Free shipping on orders over $100',
  'Expert customer support'
];

const staticRating = {
  value: 4.5,
  reviews: 120
};

const mockShipping = [
  { icon: Truck, title: 'Free Shipping', desc: 'On orders over $100' },
  { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
  { icon: Shield, title: 'Secure Payment', desc: 'SSL encrypted' }
];

const ProductPage = () => {
  const { id } = useParams();
  
  const [userRating, setUserRating] = useState(0);
const [avgRating, setAvgRating] = useState(0);
const [totalReviews, setTotalReviews] = useState(0);
  

  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [getProduct, setProduct] = useState(null);
  

  useEffect(() => {
  const fetchProducts = async () => {
    try {
      console.log("ID being used:", id);                          // ← what is id?
      console.log("URL that will be called:", `/products/${id}`)
      const res = await getProductById(id);
      console.log("Product API Response:", res);

      const product = res.product; // ✅ correct key

      setProduct(product);
      setAvgRating(product.rating || 0);
      setTotalReviews(product.ratings?.length || 0);

    } catch (error) {
      console.log(error);
    }
  };

  fetchProducts();
}, [id]);

  if (!getProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product not found</h2>
          <Link to="/" className="btn-primary">
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }
  const handleRating = async (star) => {
  try {
    setUserRating(star);

    const res = await giveProductRating(getProduct._id, star);

    setAvgRating(res.rating);
    setTotalReviews(res.totalRatings);

    

  } catch (error) {
    console.log(error);
  }
};

  const productImages = [getProduct.imageUrl];

  const AddtoCart = async (getProduct)=>{
    try {
      console.log("PRODUCT RECEIVED:", getProduct);
  
      const payload = {
        productId: getProduct._id,
        sellerId: getProduct.sellerId,
        categoryId: getProduct.categoryId,
        quantity: quantity,
        price: getProduct.price
      }
      console.log(payload);
      const res = await addToCart(payload);
      console.log(res);
      
      alert('Product added successfully');
    } catch (error) {
      console.log(error);
    }
  }

  // const handleAddToCart = () => {
  //   addToCart(getProduct, quantity);
  // };

  const handleQuantityChange = (delta) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  if(getProduct)

  return (
    <div className="min-h-screen bg-white py-8">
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
          <Link 
            to={`/category/${getProduct.categoryId?._id}`} 
            className="hover:text-gray-900 transition-colors capitalize"
          >
            {getProduct.categoryId?.name}
          </Link>
          <span>/</span>
          <span className="text-gray-900 truncate">{getProduct.title}</span>
        </motion.nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Product Images */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-square overflow-hidden rounded-2xl bg-gray-100">
              <motion.img
                src={productImages[selectedImageIndex]}
                alt={getProduct.title}
                className="w-full h-full object-cover"
                key={selectedImageIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <div className="grid grid-cols-4 gap-4">
              {productImages.map((img, index) => (
                <motion.button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`aspect-square overflow-hidden rounded-xl border-2 transition-all ${
                    selectedImageIndex === index 
                      ? 'border-black' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Product Title */}
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              {getProduct.title}
            </h1>

            {/* Overall Rating */}
<div className="flex items-center gap-2 mb-6">

  {[...Array(5)].map((_, i) => (
    <Star
      key={i}
      className={`h-5 w-5 ${
        i < Math.round(avgRating)
          ? "fill-yellow-400 text-yellow-400"
          : "text-gray-300"
      }`}
    />
  ))}

  <span className="ml-2 font-medium text-gray-700">
    {avgRating.toFixed(1)} ({totalReviews} reviews)
  </span>



</div>

            {/* Price */}
            <div className="flex items-center gap-4 text-2xl font-bold text-gray-900 mb-4">
              ${getProduct.price}
            </div>

            {/* Description */}
            <div className="text-gray-600 text-lg leading-relaxed mb-4">
              {getProduct.description}
            </div>

            {/* Features */}
            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-2">Features:</h3>
              <ul className="list-disc ml-5 text-gray-700 space-y-1">
                {staticFeatures.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>

            {/* Quantity */}
            <div className="border-t pt-6 mb-6 flex items-center gap-6">
              <span className="font-medium">Quantity:</span>
              <div className="flex items-center gap-3">
                <motion.button
                  onClick={() => handleQuantityChange(-1)}
                  className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-400"
                >
                  <Minus className="h-4 w-4" />
                </motion.button>
                
                <span className="text-lg font-semibold px-4 py-2 bg-gray-50 rounded-lg min-w-[3rem] text-center">
                  {quantity}
                </span>
                
                <motion.button
                  onClick={() => handleQuantityChange(1)}
                  className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-400"
                >
                  <Plus className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            {/* Add to Cart */}
            <motion.button
              onClick={(e) => {
                                e.preventDefault();
                                console.log("PRODUCT RECEIVED:", getProduct);
                                console.log("FUNCTION RETURN:", addToCart);
              
                                AddtoCart(getProduct);
                              }}
              className="flex-1 btn-primary justify-center mb-6"
            >
              Add to Cart - ${(getProduct.price * quantity).toFixed(2)}
              
            </motion.button>
            {/* Give Your Rating */}
<div className="border-t pt-6 mt-6">

  <h3 className="font-semibold text-lg mb-3">
    Give Your Rating
  </h3>

  <div className="flex items-center gap-2">

    {[1,2,3,4,5].map((star) => (
      <Star
        key={star}
        onClick={() => handleRating(star)}
        className={`h-7 w-7 cursor-pointer transition ${
          star <= userRating
            ? "fill-yellow-400 text-yellow-400"
            : "text-gray-300 hover:text-yellow-400"
        }`}
      />
    ))}

  </div>

  

</div>
            {/* Shipping / Returns / Warranty */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {mockShipping.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex items-center gap-3">
                    <Icon className="h-6 w-6 text-green-600" />
                    <div>
                      <div className="font-medium text-sm">{item.title}</div>
                      <div className="text-xs text-gray-500">{item.desc}</div>
                    </div>
                  </div>
                )
              })}
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
