"use client";
import React, { useEffect, useState } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getAllPromotion } from "@/api/promotionApi";

import { GetStatusColor } from "../../admin/utils/statusColor";

const PromotionList = () => {
  const [promotions, setPromotions] = useState([]);
  const [status, setStatus] = useState("active");
  const [appliesTo, setAppliesTo] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPromotions = async () => {
      try {
        const res = await getAllPromotion(status, appliesTo);
        console.log(res);
        setPromotions(res.promotion || []);
      } catch (error) {
        console.error("Error fetching promotions:", error);
        setPromotions([]);
      }
    };
    fetchPromotions();
  }, [status, appliesTo]);

  const EditHandler = (id) => {
    navigate(`/admin/promotions/update/${id}`);
  };

  const RemoveHandler = (id) => {
    navigate(`/admin/promotions/delete/${id}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      {/* Header Section */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-lg font-semibold">Promotion Management</h3>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            {/* Status Filter */}
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded text-xs w-full sm:w-auto"
            >
              <option value="">All</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            {/* AppliesTo Filter */}
            <select
              value={appliesTo}
              onChange={(e) => setAppliesTo(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded text-xs w-full sm:w-auto"
            >
              <option value="">All Types</option>
              <option value="product">Product</option>
              <option value="category">Category</option>
              <option value="brand">Brand</option>
            </select>

            {/* Add Promotion */}
            <button
              onClick={() => navigate("/admin/promotions/create")}
              className="bg-black text-white px-3 py-1.5 rounded flex items-center gap-1 text-xs hover:bg-gray-800 transition-all w-full sm:w-auto"
            >
              <Plus className="h-3 w-3" />
              Add Promotion
            </button>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Applies To
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {promotions.length > 0 ? (
              promotions.map((promo) => (
                <tr key={promo._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{promo.title}</td>
                  <td className="px-6 py-4">{promo.appliesTo}</td>
                  <td className="px-6 py-4 text-right">
                    <span
                      className={`px-2 py-1 inline-flex text-xs font-semibold rounded-full ${GetStatusColor(
                        promo.status
                      )}`}
                    >
                      {promo.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right flex gap-2 justify-end">
                    <Edit
                      onClick={() => EditHandler(promo._id)}
                      className="h-4 w-4 text-gray-600 cursor-pointer hover:text-indigo-600"
                    />
                    <Trash2
                      onClick={() => RemoveHandler(promo._id)}
                      className="h-4 w-4 text-red-600 cursor-pointer hover:text-red-700"
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                  No promotions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PromotionList;
