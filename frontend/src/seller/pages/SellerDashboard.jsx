import { useEffect, useState } from "react";
import { getOrdersBySeller } from "@/api/orderApi";
import { getProductBySeller } from "@/api/productApi";

// Layout
import SellerHeader from "../components/Layout/SellerHeader";
import SellerTabs from "../components/Layout/SellerTabs";

// Overview
import SellerStatsCard from "../components/Overview/SellerStatsCard";
import QuickActions from "../components/Overview/QuickActions";
import SellerRecentOrders from "../components/Overview/SellerRecentOrders";

// Products
import SellerProductsGrid from "@/pages/productManagement/SellerProductsGrid";

// Orders
import OrderBySeller from "@/pages/OrderManagement/SellerOrdersList";

// Transaction
import SellerTransactionList from "@/pages/TransactionManagement/TransactionBySeller";

// Settings
import StoreSettingsForm from "../components/Settings/StoreSettingsForm";

// Icons
import { DollarSign, Star, TrendingUp, Package } from "lucide-react";

const SellerDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const sellerId = localStorage.getItem("sellerId"); // make sure sellerId is correct

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        // Parallel API calls
        const [ordersRes, productsRes] = await Promise.all([
          getOrdersBySeller(sellerId),
          getProductBySeller(),
        ]);

        const orders = ordersRes.orders || [];
        const sellerProducts = productsRes.products || [];

        // Total sales for seller only
const totalSales = orders.reduce(
  (acc, order) => acc + (order.productAmount || 0),
  0
);

        // -------- TOTAL PRODUCTS --------
        const totalProducts = sellerProducts.length;

        const totalRatings = sellerProducts.reduce((sum, product) => {
  const ratings = product.ratings || [];
  return sum + ratings.reduce((a, b) => a + b, 0);
}, 0);

const countRatings = sellerProducts.reduce((sum, product) => {
  const ratings = product.ratings || [];
  return sum + ratings.length;
}, 0);

const avgRating = countRatings > 0 ? totalRatings / countRatings : 0;

        // -------- GROWTH (example) --------
        const growth = "15%";

        // -------- SET STATS --------
        setStats([
          {
            title: "Total Sales",
            value: `$${totalSales.toFixed(2)}`,
            change: "+12%",
            trend: "up",
            icon: DollarSign,
            color: "green",
          },
          {
            title: "Average Rating",
            value: avgRating,
            change: "+0.2",
            trend: "up",
            icon: Star,
            color: "yellow",
          },
          {
            title: "Products",
            value: totalProducts,
            change: "+0",
            trend: "up",
            icon: Package,
            color: "blue",
          },
          {
            title: "Growth",
            value: growth,
            change: "+5%",
            trend: "up",
            icon: TrendingUp,
            color: "purple",
          },
        ]);

        // Recent orders
const formattedOrders = orders
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  .slice(0, 3)
  .map(order => ({
    id: `#${order._id.slice(-4)}`,
    customer: order.buyerId?.username || "Unknown",
    product: order.products?.[0]?.productId?.title || "Product",
    amount: `$${order.productAmount?.toFixed(2) || 0}`,
    commission: `$${order.commissionAmount?.toFixed(2) || 0}`,
    net: `$${order.netAmount?.toFixed(2) || 0}`,
    status: order.paymentStatus,
    date: new Date(order.createdAt).toLocaleDateString(),
  }));
        setRecentOrders(formattedOrders);
        setProducts(sellerProducts);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (sellerId) fetchDashboardData();
  }, [sellerId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-500">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <SellerHeader />
        
        {/* Tabs — horizontally scrollable on small screens */}
        <div className="mb-4 sm:mb-6 lg:mb-8 overflow-x-auto scrollbar-hide -mx-3 px-3 sm:mx-0 sm:px-0">
          <div className="min-w-max sm:min-w-0">
            <SellerTabs activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </div>

        {/* Tab Content */}
        <div className="w-full min-w-0">

        {/* Overview */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <SellerStatsCard key={i} stat={stat} index={i} />
              ))}
            </div>

            <QuickActions />
            <SellerRecentOrders recentOrders={recentOrders} />
          </div>
        )}

        {/* Products */}
        {activeTab === "products" && <SellerProductsGrid />}

        {/* Orders */}
        {activeTab === "orders" && <OrderBySeller />}

        {/* Transactions */}
        {activeTab === "transactions" && <SellerTransactionList />}

        {/* Settings */}
        {activeTab === "settings" && <StoreSettingsForm />}
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;