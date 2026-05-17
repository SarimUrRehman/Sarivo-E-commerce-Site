import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  Star,
  Eye,
  Download,
  Search,
  ChevronDown
} from 'lucide-react';
import { getOrdersByBuyer } from '@/api/orderApi';

const OrdersPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // order success state (after checkout)
  const orderSuccess = location.state?.orderSuccess;
  const newOrderId = location.state?.newOrder;

  // ================= FETCH ORDERS =================
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getOrdersByBuyer();
        console.log(res.orders);
        setOrders(res.orders || []);
      } catch (error) {
        console.error('Failed to fetch orders', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // ================= HELPERS =================
  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing':
        return <Clock className="h-5 w-5 text-blue-500" />;
      case 'shipped':
        return <Truck className="h-5 w-5 text-purple-500" />;
      case 'delivered':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      processing: 'text-blue-600 bg-blue-100',
      shipped: 'text-purple-600 bg-purple-100',
      delivered: 'text-green-600 bg-green-100',
      cancelled: 'text-red-600 bg-red-100'
    };
    return colors[status] || 'text-gray-600 bg-gray-100';
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

  // ================= FILTER + SEARCH =================
  const filteredOrders = orders.filter((order) => {
    const matchesFilter =
      activeFilter === 'all' || order.status === activeFilter;
      return matchesFilter
    
  });

  // ================= SORT =================
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'oldest':
        return new Date(a.createdAt) - new Date(b.createdAt);
      case 'amount-high':
        return b.total - a.total;
      case 'amount-low':
        return a.total - b.total;
      default:
        return 0;
    }
  });

  // ================= FILTER COUNTS =================
  const filterOptions = [
    { id: 'all', label: 'All Orders', count: orders.length },
    {
      id: 'processing',
      label: 'Processing',
      count: orders.filter((o) => o.status === 'processing').length
    },
    {
      id: 'shipped',
      label: 'Shipped',
      count: orders.filter((o) => o.status === 'shipped').length
    },
    {
      id: 'delivered',
      label: 'Delivered',
      count: orders.filter((o) => o.status === 'delivered').length
    }
  ];

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-lg">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">

        {/* SUCCESS MESSAGE */}
        {orderSuccess && (
          <motion.div
            className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <h3 className="font-semibold text-green-800">
                  Order placed successfully!
                </h3>
                <p className="text-green-700">
                  Your order {newOrderId} has been received.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">My Orders</h1>
          <p className="text-gray-600 mt-1">
            Track and manage your orders
          </p>
        </div>

        {/* FILTERS */}
        <div className="bg-white p-6 rounded-2xl shadow-sm mb-6">
          <div className="flex flex-col lg:flex-row gap-4 justify-between">

            <div className="flex flex-wrap gap-2">
              {filterOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setActiveFilter(opt.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    activeFilter === opt.id
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {opt.label} ({opt.count})
                </button>
              ))}
            </div>

            <div className="flex gap-3 w-full lg:w-auto">
              

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border rounded-lg px-4 py-2 pr-8"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="amount-high">High to Low</option>
                  <option value="amount-low">Low to High</option>
                </select>
                <ChevronDown className="absolute right-2 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {/* ORDERS LIST */}
        {sortedOrders.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center">
            <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No orders found</p>
          </div>
        ) : (
          <div className="space-y-6">
            {sortedOrders.map((order, index) => (
              <motion.div
                key={order._id}
                className="bg-white rounded-2xl shadow-sm border overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="p-6 border-b">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-semibold">
                        #{order._id.slice(-6)}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <div className="text-right">
                      <div className="font-bold text-xl">
                        ${order.finalAmount.toFixed(2)}
                      </div>
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm capitalize ${getStatusColor(
                          order.status
                        )}`}
                      >
                        {getStatusIcon(order.status)}
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* ITEMS */}
                <div className="p-6 space-y-4">
                  {order?.products?.map((item) => (
                    <div
                      key={item._id}
                      className="flex items-center gap-4"
                    >
                      <img
                        src={item?.productId?.imageUrl}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium">{item?.productId?.title}</h4>
                        <p className="text-sm text-gray-600">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <div className="font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* ACTIONS */}
                <div className="px-6 py-4 border-t flex justify-between items-center">
                  <p className="text-sm text-gray-600">
                    {order.shippingAddress?.addressLine1}
                  </p>
                  
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
