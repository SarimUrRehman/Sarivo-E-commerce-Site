import { Plus, Package, TrendingUp, Star } from "lucide-react";
import { useAppContext } from "@/App"; // your context
import { useNavigate } from "react-router-dom";

const QuickActions = () => {
  const { orders, products } = useAppContext();
  const navigate = useNavigate();

  // Count pending orders
  const pendingOrdersCount = orders.filter(o => o.status === "pending").length;

  // Count low stock products
  const lowStockCount = products.filter(p => p.stock <= 5).length;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {/* Add Product */}
      <button
        onClick={() => navigate("/product/add")}
        className="p-3 sm:p-4 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left"
      >
        <Plus className="h-5 w-5 text-green-600 flex-shrink-0" />
        <span className="text-xs sm:text-sm">Add Product</span>
      </button>

      {/* Manage Inventory */}
      <button
        onClick={() => navigate("/seller/products/get")}
        className="p-3 sm:p-4 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left relative"
      >
        <Package className="h-5 w-5 text-blue-600 flex-shrink-0" />
        <span className="text-xs sm:text-sm">Manage Inventory</span>
        {lowStockCount > 0 && (
          <span className="absolute top-1 right-1 sm:top-0 sm:right-0 -mt-1 -mr-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
            {lowStockCount}
          </span>
        )}
      </button>

      {/* View Analytics */}
      <button
        onClick={() => navigate("/seller")}
        className="p-3 sm:p-4 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left"
      >
        <TrendingUp className="h-5 w-5 text-purple-600 flex-shrink-0" />
        <span className="text-xs sm:text-sm">View Analytics</span>
      </button>

      {/* Orders */}
      <button
        onClick={() => navigate("/seller/order")}
        className="p-3 sm:p-4 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left relative"
      >
        <Star className="h-5 w-5 text-yellow-600 flex-shrink-0" />
        <span className="text-xs sm:text-sm">Orders</span>
        {pendingOrdersCount > 0 && (
          <span className="absolute top-1 right-1 sm:top-0 sm:right-0 -mt-1 -mr-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
            {pendingOrdersCount}
          </span>
        )}
      </button>
    </div>
  );
};

export default QuickActions;