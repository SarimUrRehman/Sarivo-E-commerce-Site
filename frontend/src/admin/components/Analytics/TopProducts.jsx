import React, { useEffect, useState, useMemo } from "react";
import { getAllOrders } from "@/api/orderApi";

const TopProducts = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getAllOrders();
        setOrders(res.orders || []);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };
    fetchOrders();
  }, []);

  // ✅ Calculate Top Selling Products
  const topProducts = useMemo(() => {
    const productMap = {};

    orders.forEach((order) => {
      if (order.status !== "delivered") return;

      order.products.forEach((item) => {
        const product = item.productId;
        if (!product) return;

        if (!productMap[product._id]) {
          productMap[product._id] = {
            id: product._id,
            name: product.title,
            price: product.price,
            sold: 0,
          };
        }

        productMap[product._id].sold += item.quantity;
      });
    });

    return Object.values(productMap)
      .sort((a, b) => b.sold - a.sold)
      .slice(0, 3);
  }, [orders]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6">
      <h4 className="font-semibold mb-4 text-sm sm:text-base">Top Products</h4>

      {topProducts.length > 0 ? (
        <div className="space-y-2 sm:space-y-3">
          {topProducts.map((product, index) => (
            <div
              key={product.id}
              className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-300 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-xs sm:text-sm font-bold">#{index + 1}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-xs sm:text-sm truncate">
                    {product.name}
                  </div>
                  <div className="text-xs text-gray-600">
                    ${product.price}
                  </div>
                </div>
              </div>

              <div className="text-right flex-shrink-0 ml-2">
                <div className="font-semibold text-xs sm:text-sm">
                  {product.sold} sold
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center text-sm sm:text-base">
          No sales data available
        </p>
      )}
    </div>
  );
};

export default TopProducts;