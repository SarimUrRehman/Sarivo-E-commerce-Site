import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  CreditCard, 
  Lock, 
  MapPin, 
  User, 
  Mail, 
  Phone, 
  ArrowLeft,
  CheckCircle,
  Truck,
  Calendar
} from 'lucide-react';

import { createOrder} from '@/api/orderApi';
import { getCart } from '@/api/cartApi';
import { getProfile } from '@/api/userApi';

const CheckoutPage = () => {
  
  
  const [cart , setCart] = useState({});
  const [user , setUser] = useState();
  const navigate = useNavigate();
  const {id} = useParams();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({

  // Shipping Information
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  apartment: '',
  city: '',
  state: '',
  zipCode: '',
  country: 'Pakistan',

  // Payment Information
  cardNumber: '',
  expiryDate: '',
  cvv: '',
  nameOnCard: '',

  // Order Options
  shippingMethod: 'standard',
  paymentMethod: 'card',
});

  useEffect(()=>{
    const fetchUser = async()=>{
      try {
        const res = await getProfile();
        console.log(res.User);
        setUser(res.User);

      } catch (error) {
        console.log(error);
      }
    }
    fetchUser();
  },[]);
    useEffect(()=>{
    const fetchCart = async()=>{
      try {
        const res = await getCart();
        setCart(res.findCart);
        console.log(res.findCart);
      } catch (error) {
        console.log(error);
      }
    }
    
    fetchCart();
  },[]);

  
  const HandleSubmit = async () => {
  if (!validateStep(currentStep)) return;
  setIsProcessing(true);

  

  const orderPayload = {
    buyerId: user._id,
    sellerId: cart?.items?.map((item)=>item.sellerId),
    products: cart?.items?.map(item => ({
      productId: item.productId,
      quantity: item.quantity,
      price: item.price
    })),
    shippingAddress: {
      fullName: `${formData.firstName} ${formData.lastName}`,
      phone: formData.phone,
      addressLine1: formData.address,
      addressLine2: formData.apartment,
      city: formData.city,
      postalCode: formData.zipCode,
      country: formData.country
    },
    paymentMethod: formData.paymentMethod,
  };

  try {
    console.log(orderPayload);
    const res = await createOrder(orderPayload);
    setIsProcessing(false);
    navigate(`/transaction/${res.order._id}`, { state: { orderSuccess: true } });
  } catch (error) {
    console.log(error);
    setIsProcessing(false);
  }
};

  const [errors, setErrors] = useState({});

  const getCartTotal = () => {
  if (!cart?.items || !Array.isArray(cart.items)) return 0;
  return cart.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
};

const subtotal = cart?.subTotal || 0;
const discount = cart?.discountAmount || 0;

const shipping =
  formData.shippingMethod === "express"
    ? 15.99
    : formData.shippingMethod === "overnight"
    ? 29.99
    : subtotal > 100
    ? 0
    : 9.99;

const tax = subtotal * 0.08;

const total =
  subtotal + shipping + tax - discount;


  const steps = [
    { id: 1, name: 'Shipping', icon: MapPin },
    { id: 2, name: 'Payment', icon: CreditCard },
    { id: 3, name: 'Review', icon: CheckCircle }
  ];

  const shippingOptions = [
    {
      id: 'standard',
      name: 'Standard Shipping',
      price: subtotal > 100 ? 0 : 9.99,
      time: '5-7 business days',
      description: 'Free on orders over $100'
    },
    {
      id: 'express',
      name: 'Express Shipping',
      price: 15.99,
      time: '2-3 business days',
      description: 'Faster delivery'
    },
    {
      id: 'overnight',
      name: 'Overnight Shipping',
      price: 29.99,
      time: '1 business day',
      description: 'Next day delivery'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      // Shipping validation
      if (!formData.firstName) newErrors.firstName = 'First name is required';
      if (!formData.lastName) newErrors.lastName = 'Last name is required';
      if (!formData.email) newErrors.email = 'Email is required';
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      if (!formData.address) newErrors.address = 'Address is required';
      if (!formData.city) newErrors.city = 'City is required';
      if (!formData.state) newErrors.state = 'State is required';
      if (!formData.zipCode) newErrors.zipCode = 'ZIP code is required';
    }
    
    if (step === 2) {
      // Payment validation
      if (formData.paymentMethod === 'card') {
        if (!formData.cardNumber) newErrors.cardNumber = 'Card number is required';
        if (!formData.expiryDate) newErrors.expiryDate = 'Expiry date is required';
        if (!formData.cvv) newErrors.cvv = 'CVV is required';
        if (!formData.nameOnCard) newErrors.nameOnCard = 'Name on card is required';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  

  if (!cart?.items || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <button 
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <button 
            onClick={() => navigate('/cart')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Cart
          </button>
          <h1 className="text-3xl font-bold font-space-grotesk">Checkout</h1>
        </motion.div>

        {/* Progress Steps */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex items-center justify-center">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className={`flex items-center gap-3 ${
                  currentStep >= step.id ? 'text-black' : 'text-gray-400'
                }`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                    currentStep > step.id 
                      ? 'bg-black border-black text-white' 
                      : currentStep === step.id
                        ? 'border-black text-black'
                        : 'border-gray-300 text-gray-400'
                  }`}>
                    {currentStep > step.id ? (
                      <CheckCircle className="h-6 w-6" />
                    ) : (
                      <step.icon className="h-5 w-5" />
                    )}
                  </div>
                  <span className="font-medium hidden sm:block">{step.name}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`h-0.5 w-16 mx-4 ${
                    currentStep > step.id ? 'bg-black' : 'bg-gray-300'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div 
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Step 1: Shipping Information */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold mb-6">Shipping Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className={`input pl-10 ${errors.firstName ? 'border-red-500' : ''}`}
                          placeholder="First name"
                        />
                      </div>
                      {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={`input ${errors.lastName ? 'border-red-500' : ''}`}
                        placeholder="Last name"
                      />
                      {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`input pl-10 ${errors.email ? 'border-red-500' : ''}`}
                          placeholder="Email address"
                        />
                      </div>
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`input pl-10 ${errors.phone ? 'border-red-500' : ''}`}
                          placeholder="Phone number"
                        />
                      </div>
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className={`input pl-10 ${errors.address ? 'border-red-500' : ''}`}
                        placeholder="Street address"
                      />
                    </div>
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Apartment, suite, etc. (optional)
                    </label>
                    <input
                      type="text"
                      name="apartment"
                      value={formData.apartment}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="Apartment, suite, etc."
                    />
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className={`input ${errors.city ? 'border-red-500' : ''}`}
                        placeholder="City"
                      />
                      {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Country
                      </label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className={`input ${errors.state ? 'border-red-500' : ''}`}
                      >
                        <option value="">Select State</option>
                        <option value="Pakistan">Pakistan</option>
                        <option value="UAE">UAE</option>
                        <option value="India">India</option>
                        <option value="Bangladesh">Bangladesh</option>
                        <option value="USA">USA</option>
                      </select>
                      {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ZIP Code
                      </label>
                      <input
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        className={`input ${errors.zipCode ? 'border-red-500' : ''}`}
                        placeholder="ZIP Code"
                      />
                      {errors.zipCode && <p className="text-red-500 text-xs mt-1">{errors.zipCode}</p>}
                    </div>
                  </div>

                  {/* Shipping Options */}
                  <div>
                    <h4 className="text-lg font-semibold mb-4">Shipping Method</h4>
                    <div className="space-y-3">
                      {shippingOptions.map((option) => (
                        <label key={option.id} className={`block p-4 border rounded-xl cursor-pointer transition-colors ${
                          formData.shippingMethod === option.id 
                            ? 'border-black bg-gray-50' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <input
                                type="radio"
                                name="shippingMethod"
                                value={option.id}
                                checked={formData.shippingMethod === option.id}
                                onChange={handleInputChange}
                                className="text-black"
                              />
                              <div>
                                <div className="font-medium flex items-center gap-2">
                                  <Truck className="h-4 w-4" />
                                  {option.name}
                                </div>
                                <div className="text-sm text-gray-600">{option.description}</div>
                                <div className="text-sm text-gray-600 flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {option.time}
                                </div>
                              </div>
                            </div>
                            <div className="text-lg font-semibold">
                              {option.price === 0 ? 'Free' : `$${option.price}`}
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Payment Information */}
{currentStep === 2 && (
  <div className="space-y-6">
    <h3 className="text-xl font-semibold mb-6">Payment Information</h3>
    
    {/* Payment Methods */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Payment Method
      </label>
      <div className="space-y-2">
        {/* Cash on Delivery */}
        <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${
          formData.paymentMethod === 'COD' ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'
        }`}>
          <input
            type="radio"
            name="paymentMethod"
            value="COD"
            checked={formData.paymentMethod === 'COD'}
            onChange={handleInputChange}
            className="text-black mr-3"
          />
          Cash on Delivery
        </label>

        {/* Credit/Debit Card */}
        <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${
          formData.paymentMethod === 'card' ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'
        }`}>
          <input
            type="radio"
            name="paymentMethod"
            value="card"
            checked={formData.paymentMethod === 'card'}
            onChange={handleInputChange}
            className="text-black mr-3"
          />
          <CreditCard className="h-5 w-5 mr-2" />
          Credit/Debit Card
        </label>

        {/* Wallet */}
        <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${
          formData.paymentMethod === 'wallet' ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'
        }`}>
          <input
            type="radio"
            name="paymentMethod"
            value="wallet"
            checked={formData.paymentMethod === 'wallet'}
            onChange={handleInputChange}
            className="text-black mr-3"
          />
          Wallet
        </label>
      </div>
    </div>

    {/* Card Fields (only show if 'card' is selected) */}
    {formData.paymentMethod === 'card' && (
      <>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
          <div className="relative">
            <CreditCard className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleInputChange}
              className={`input pl-10 ${errors.cardNumber ? 'border-red-500' : ''}`}
              placeholder="1234 5678 9012 3456"
              maxLength={19}
            />
          </div>
          {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
            <input
              type="text"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleInputChange}
              className={`input ${errors.expiryDate ? 'border-red-500' : ''}`}
              placeholder="MM/YY"
              maxLength={5}
            />
            {errors.expiryDate && <p className="text-red-500 text-xs mt-1">{errors.expiryDate}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                name="cvv"
                value={formData.cvv}
                onChange={handleInputChange}
                className={`input pl-10 ${errors.cvv ? 'border-red-500' : ''}`}
                placeholder="123"
                maxLength={4}
              />
            </div>
            {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Name on Card</label>
          <input
            type="text"
            name="nameOnCard"
            value={formData.nameOnCard}
            onChange={handleInputChange}
            className={`input ${errors.nameOnCard ? 'border-red-500' : ''}`}
            placeholder="John Doe"
          />
          {errors.nameOnCard && <p className="text-red-500 text-xs mt-1">{errors.nameOnCard}</p>}
        </div>
      </>
    )}
  </div>
)}

              {/* Step 3: Review Order */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold mb-6">Review Your Order</h3>
                  
                  {/* Order Items */}
                  <div className="border border-gray-200 rounded-xl p-4">
                    <h4 className="font-semibold mb-4">Order Items</h4>
                    <div className="space-y-3">
                      {cart?.items?.map((item) => (
                        <div key={item._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <img src={item?.productId?.imageUrl} alt={item?.productId?.title} className="w-12 h-12 rounded-lg object-cover" />
                            <div>
                              <div className="font-medium">{item?.productId?.title}</div>
                              <div className="text-sm text-gray-600">Qty: {item.quantity}</div>
                            </div>
                          </div>
                          <div className="font-semibold">${(item.price * item.quantity).toFixed(2)}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div className="border border-gray-200 rounded-xl p-4">
                    <h4 className="font-semibold mb-2">Shipping Address</h4>
                    <p className="text-gray-600">
                      {formData.firstName} {formData.lastName}<br />
                      {formData.address}{formData.apartment && `, ${formData.apartment}`}<br />
                      {formData.city}, {formData.state} {formData.zipCode}
                    </p>
                  </div>

                  {/* Payment Method */}
                  <div className="border border-gray-200 rounded-xl p-4">
                    <h4 className="font-semibold mb-2">Payment Method</h4>
                    <p className="text-gray-600">
                      Credit Card ending in {formData.cardNumber.slice(-4)}
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t">
                {currentStep > 1 && (
                  <button
                    onClick={prevStep}
                    className="btn-secondary"
                  >
                    <ArrowLeft className="h-5 w-5 mr-2" />
                    Back
                  </button>
                )}
                
                <div className="ml-auto">
                  {currentStep < 3 ? (
                    <button
                      onClick={nextStep}
                      className="btn-primary"
                    >
                      Continue
                    </button>
                  ) : (
                    <button
                      onClick={HandleSubmit}
                      disabled={isProcessing}
                      className="btn-primary"
                    >
                      {isProcessing ? (
                        <>
                          <div className="loading-spinner mr-2"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <Lock className="h-5 w-5 mr-2" />
                          Place Order
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <motion.div 
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
              
              <div className="space-y-3 mb-4">
                {cart?.items?.map((item) => (
                  <div key={item._id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <img src={item?.productId?.imageUrl} alt={item?.productId?.title} className="w-8 h-8 rounded object-cover" />
                      <span className="truncate max-w-[120px]">{item?.productId?.title}</span>
                      <span className="text-gray-500">x{item.quantity}</span>
                    </div>
                    <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                    
                  </div>
                  
                ))}
              </div>

              <div className="space-y-2 text-sm border-t pt-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                {/* <div className="flex justify-between">
                  <span className="text-gray-600">FinalPrice</span>
                  <span className="font-semibold">${cart?.finalPrice}</span>
                </div> */}
                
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

                {cart?.discountAmount > 0 && (
              <div className="flex justify-between">
    <span className='text-grey-600'>Discount</span>
    <span className='text-green-600'>- ${cart.discountAmount.toFixed(2)}</span>
  </div>
)}
                
                <div className="flex justify-between pt-2 border-t font-bold text-lg">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              

              {/* Security Badge */}
              <div className="mt-6 text-center">
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                  <Lock className="w-4 h-4" />
                  Secure SSL encrypted payment
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;