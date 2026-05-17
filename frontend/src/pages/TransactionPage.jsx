import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import {
  CreditCard,
  Lock,
  ArrowLeft,
  CheckCircle
} from 'lucide-react';

import { getOrderById } from '@/api/orderApi';
import { createTransaction } from '@/api/transactionApi';

const TransactionPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await getOrderById(orderId);
        setOrder(res.order);
        console.log(res.order);

      } catch (err) {
        setError('Failed to load order');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  const handlePayment = async () => {
    setProcessing(true);
    setError('');

    try {
      const res = await createTransaction({
        orderId: order._id,
        paymentMethod: order.paymentMethod
      });
      

       // ✅ SAFE CHECK
    if (res?.transaction?.status === "success") {
      navigate(`/buyerOrders`, {
        state: { paymentSuccess: true }
      });
    } else {
      setError("Payment failed. Please try again.");
    }
    } catch (err) {
      setError('Payment error occurred');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!order) {
    return <div className="min-h-screen flex items-center justify-center">Order not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4">

        {/* Header */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-black mb-4"
          >
            <ArrowLeft className="h-5 w-5" />
            Back
          </button>

          <h1 className="text-3xl font-bold">Complete Payment</h1>
          <p className="text-gray-600 mt-1">
            Order #{order._id}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Content */}
          <div className="lg:col-span-2">
            <motion.div
              className="bg-white rounded-2xl shadow-sm border p-6 space-y-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {/* Order Review */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Order Review</h3>

                <div className="space-y-3">
                  {order.products.map(item => (
                    <div
                      key={item._id}
                      className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <div className="font-medium">{item.productId.title}</div>
                        <div className="text-sm text-gray-600">
                          Qty: {item.quantity}
                        </div>
                      </div>
                      <div className="font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Info */}
              <div className="border rounded-xl p-4">
                <h4 className="font-semibold mb-2">Shipping Address</h4>
                <p className="text-gray-600">
                  {order.shippingAddress.fullName}<br />
                  {order.shippingAddress.addressLine1}<br />
                  {order.shippingAddress.city}, {order.shippingAddress.country}
                </p>
              </div>

              {/* Payment Method */}
              <div className="border rounded-xl p-4">
                <h4 className="font-semibold mb-2">Payment Method</h4>
                <p className="flex items-center gap-2 text-gray-700">
                  <CreditCard className="h-5 w-5" />
                  {order.paymentMethod.toUpperCase()}
                </p>
              </div>

              {/* Error */}
              {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {/* Pay Button */}
              <button
                onClick={handlePayment}
                disabled={processing}
                className="btn-primary w-full"
              >
                {processing ? (
                  <>Processing...</>
                ) : (
                  <>
                    <Lock className="h-5 w-5 mr-2" />
                    Pay Now
                  </>
                )}
              </button>
            </motion.div>
          </div>

          {/* Summary */}
          <div>
            <motion.div
              className="bg-white rounded-2xl shadow-sm border p-6 sticky top-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h3 className="text-lg font-semibold mb-4">Payment Summary</h3>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Total Items</span>
                  <span>{order.products.length}</span>
                </div>

                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Total</span>
                  <span>${order.totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-center text-sm text-gray-500 gap-2">
                <CheckCircle className="h-4 w-4" />
                Secure payment
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionPage;
