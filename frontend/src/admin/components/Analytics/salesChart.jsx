import React, { useEffect, useState, useMemo } from "react";
import { getAllOrders } from "@/api/orderApi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const SalesChart = () => {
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

  // ✅ Calculate Monthly Revenue
  const monthlyData = useMemo(() => {
    const months = {};

    orders.forEach((order) => {
      if (order.status !== "delivered") return; // Only count completed sales

      const date = new Date(order.createdAt);
      const monthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;

      if (!months[monthKey]) {
        months[monthKey] = 0;
      }

      months[monthKey] += order.finalAmount;
    });

    // Convert object → array
    return Object.keys(months).map((key) => {
      const [year, month] = key.split("-");
      return {
        name: `${month}/${year}`,
        revenue: months[key],
      };
    });
  }, [orders]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6">
      <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Sales Analytics</h3>

      {monthlyData.length > 0 ? (
        <div className="h-48 sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="name" 
                fontSize={12}
                tick={{ fontSize: 10 }}
              />
              <YAxis 
                fontSize={12}
                tick={{ fontSize: 10 }}
              />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#2563eb"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="h-48 sm:h-64 flex items-center justify-center bg-gray-50 rounded-xl">
          <p className="text-gray-500 text-sm sm:text-base">No sales data available</p>
        </div>
      )}
    </div>
  );
};

export default SalesChart;