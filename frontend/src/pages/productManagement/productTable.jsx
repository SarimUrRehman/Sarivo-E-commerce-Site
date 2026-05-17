"use client";
import React, { useEffect, useState } from "react";
import { Plus, Edit, Trash2, ArrowUpDown } from "lucide-react";
import { GetStatusColor } from "../../admin/utils/statusColor";
import { useNavigate } from "react-router-dom";
import { viewProduct } from "@/api/productApi";

 const ViewProductform = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
    const [sort, setSort] = useState("asc");
    const [status, setStatus] = useState("");

  useEffect(() => {
  const fetchProducts = async () => {
    try {
      const res = await viewProduct(
        null, // categoryId
        null, // sellerId
        null, // brandId
        null, // minPrice
        null, // maxPrice
        sort,
        search
      );

      let data = res.products || [];

      // ✅ Search Filter
      if (search) {
        data = data.filter((prod) =>
          prod.title.toLowerCase().includes(search.toLowerCase())
        );
      }

      // ✅ Status Filter
      if (status) {
        data = data.filter((prod) => prod.status === status);
      }

      // ✅ Sorting
      data = data.sort((a, b) =>
        sort === "asc" ? a.price - b.price : b.price - a.price
      );

      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
    }
  };

  fetchProducts();
}, [status, search, sort]);

  const EditHandler = (id) => {
    navigate(`/products/${id}`);
  };

  const RemoveHandler = (id) => {
    navigate(`/products/delete/${id}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      {/* Header Section */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-lg font-semibold">Product Management</h3>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            {/* Status Filter */}
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded text-xs w-full sm:w-auto"
            >
              <option value="">All</option>
              <option value="active">active</option>
              <option value="pendingApproval">Inactive</option>
            </select>
      
            {/* Search */}
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded text-xs w-full sm:w-auto"
            />
      
            {/* Sort */}
            <button
              onClick={() => setSort(sort === "asc" ? "desc" : "asc")}
              className="p-1.5 border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-1 w-full sm:w-auto"
            >
              <ArrowUpDown className="h-3 w-3 text-gray-600" />
              <span className="text-xs">{sort === "asc" ? "Asc" : "Desc"}</span>
            </button>
      
            {/* Add Product */}
            <button
              onClick={() => navigate("/product/add")}
              className="bg-black text-white px-3 py-1.5 rounded flex items-center gap-1 text-xs hover:bg-gray-800 transition-all w-full sm:w-auto"
            >
              <Plus className="h-3 w-3" />
              Add Product
            </button>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto scrollbar-hide">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Product Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Image
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Price
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {products.length > 0 ? (
              products.map((prod) => (
                <tr key={prod._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-sm truncate max-w-[150px]">{prod.title}</td>
                  <td className="px-6 py-4 text-sm line-clamp-2 max-w-[200px]">
                    {prod.description}
                  </td>
                  <td className="px-6 py-4">
                    {prod.imageUrl ? (
                      <img
                        src={prod.imageUrl}
                        alt={prod.title}
                        className="h-12 w-12 object-cover rounded border"
                      />
                    ) : (
                      <div className="h-12 w-12 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-xs">
                        No Img
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 font-medium text-sm">${prod.price}</td>
                  <td className="px-6 py-4 text-right">
                    <span
                      className={`px-2 py-1 inline-flex text-xs font-semibold rounded-full ${GetStatusColor(
                        prod.status
                      )}`}
                    >
                      {prod.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right flex gap-2 justify-end">
                    <Edit
                      onClick={() => EditHandler(prod._id)}
                      className="h-4 w-4 text-gray-600 cursor-pointer hover:text-indigo-600"
                    />
                    <Trash2
                      onClick={() => RemoveHandler(prod._id)}
                      className="h-4 w-4 text-red-600 cursor-pointer hover:text-red-700"
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewProductform;
