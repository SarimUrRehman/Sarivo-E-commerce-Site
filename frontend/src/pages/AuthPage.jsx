import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Chrome } from 'lucide-react';
import { useAppContext } from '../App';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { SignUp , SignIn , forgotPassword  } from '@/api/authApi';
import { useGoogleLogin } from "@react-oauth/google";
import { GoogleSignIn } from '@/api/authApi';
import { GoogleLogin } from '@react-oauth/google';

const AuthPage = () => {
  const { login } = useAppContext();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmedPassword: '',
    role: "buyer"
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

 
  const navigate = useNavigate();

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
 

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin) {
      if (!formData.name) {
        newErrors.name = 'Name is required';
      }
      if (!formData.confirmedPassword) {
  newErrors.confirmedPassword = 'Please confirm your password';
} else if (formData.password !== formData.confirmedPassword) {
  newErrors.confirmedPassword = 'Passwords do not match';
}

    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
     try {
      if(isLogin){
       const res = await SignIn(formData.email, formData.password);


        const { token, user } = res;

const userData = {
  token: token,
  role: user.role,
  id: user.id,
  name: user.name,
  email: user.email
};

localStorage.setItem("user", JSON.stringify(userData));

login(userData);

if (userData.role === "admin") navigate("/admin");
else if (userData.role === "seller") navigate("/seller");
else if (userData.role === "buyer") navigate("/");
    }
    else{
      try {
  const res = await SignUp({
    username: formData.name,
    email: formData.email,
    password: formData.password,
    confirmedPassword: formData.confirmedPassword,
    role: formData.role
  });

  console.log("Signup Response:", res); 
  

  const { token, user } = res; 

  const userData = {
  token: token,
  role: user.role,
  id: user.id,
  name: user.name,
  email: user.email
};

localStorage.setItem("user", JSON.stringify(userData));

login(userData);

if (userData.role === "admin") navigate("/admin");
else if (userData.role === "seller") navigate("/seller");
else if (userData.role === "buyer") navigate("/");

} catch (error) {
  console.error("Signup error:", error.response?.data || error.message);
}

   }
    } catch (error) {
      console.log(error)
    }

    
    
  };

  
  const ForgotPassHandler = async () => {
  try {
    const res = await forgotPassword(formData.email);
    alert('Email sent successfully');
    console.log("Email sent:", res.message);
   
  } catch (error) {
    console.error("Forgot password error:", error.response?.data || error.message);
  }
};




  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  const formVariants = {
    initial: { opacity: 0, x: isLogin ? -20 : 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: isLogin ? 20 : -20 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div 
        className="max-w-md w-full space-y-8"
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <motion.div 
            className="mx-auto h-12 w-12 bg-black rounded-xl flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-white font-bold text-xl">S</span>
          </motion.div>
          <h2 className="mt-6 text-3xl font-bold font-space-grotesk text-gray-900">
            {isLogin ? 'Welcome back!' : 'Create your account'}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {isLogin 
              ? 'Sign in to your account to continue shopping' 
              : 'Join thousands of satisfied customers'
            }
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          {/* Toggle Buttons */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-8">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all duration-200 ${
                isLogin 
                  ? 'bg-white text-black shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all duration-200 ${
                !isLogin 
                  ? 'bg-white text-black shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Sign Up
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.form 
              key={isLogin ? 'login' : 'signup'}
              onSubmit={handleSubmit}
              className="space-y-6"
              variants={formVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              {/* Name Field (Sign Up Only) */}
              {!isLogin && (
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2" >
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      id="name"
                      name="name"
                      type="text"
                      
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`input pl-10 ${errors.name ? 'border-red-500' : ''}`}
                      placeholder="Enter your full name"
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
              )}

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`input pl-10 ${errors.email ? 'border-red-500' : ''}`}
                    placeholder="Enter your email"
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    
                    onChange={handleInputChange}
                    className={`input pl-10 pr-10 ${errors.password ? 'border-red-500' : ''}`}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              </div>

              {/* Confirm Password Field (Sign Up Only) */}
              {!isLogin && (
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
  id="confirmedPassword"
  name="confirmedPassword"
  type={showPassword ? 'text' : 'password'}
  value={formData.confirmedPassword}
  onChange={handleInputChange}
  className={`input pl-10 ${errors.confirmedPassword ? 'border-red-500' : ''}`}
  placeholder="Confirm your password"
/>

                  </div>
                  {errors.confirmedPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmedPassword}</p>}
                </div>
              )}

              {/* Role Selection (Sign Up Only) */}
              {!isLogin && (
                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
                    Account Type
                  </label>
                  <select
                    id="role"
                    name="role" 
                    
                    value={formData.role}
                    onChange={handleInputChange}
                    className="input"
                  >
                    <option value="buyer">buyer</option>
                    <option value="seller">seller</option>
                    <option value="admin">admin</option>
                  </select>
                </div>
              )}

              {/* Forgot Password Link (Login Only) */}
             {isLogin && (
  <div className="flex justify-end">
   <Link 
  onClick={ForgotPassHandler}
   
  className="text-sm text-gray-600 hover:text-black transition-colors"
>
  Forgot your password?
</Link>

  </div>
)}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary group justify-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? (
                  <div className="loading-spinner"></div>
                ) : (
                  <>
                    {isLogin ? 'Sign In' : 'Create Account'}
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or continue with</span>
                </div>
              </div>

              
<GoogleLogin
  onSuccess={async (credentialResponse) => {
    try {
      const id_token = credentialResponse.credential;
      console.log("ID Token:", id_token);

      // wait for API call to finish
      const res = await GoogleSignIn(id_token);

      // assuming your backend returns { token, user }
      const { token, user } = res.data;

console.log("Login Response:", res);
console.log("Logged in user:", user);

// create unified user object
const userData = {
  token: token,
  role: user.role,
  id: user.id,
  name: user.name,
  email: user.email
};

// store user object
localStorage.setItem("user", JSON.stringify(userData));

// optional debug
console.log("Stored User:", userData);

// save user in context
login(userData);

// redirect by role
if (userData.role === "admin") navigate("/admin");
else if (userData.role === "seller") navigate("/seller");
else navigate("/");
} catch (error) {
      console.error("Google login failed:", error);
    }
  }}
  onError={() => {
    console.log("Login Failed");
  }}
/>

            </motion.form>
          </AnimatePresence>
        </div>

        <p className="text-center text-sm text-gray-600">
          By continuing, you agree to our{' '}
          <a href="#" className="text-black hover:underline">Terms of Service</a>
          {' '}and{' '}
          <a href="#" className="text-black hover:underline">Privacy Policy</a>
        </p>
      </motion.div>
    </div>
  );
};

export default AuthPage;