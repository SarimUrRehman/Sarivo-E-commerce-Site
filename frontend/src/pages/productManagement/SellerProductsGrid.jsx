// import React, { useEffect, useState } from "react";
// import { Eye, Edit, Trash2, Plus } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { GetStatusColor } from "@/seller/utils/statusColor";
// import { getProductBySeller } from "@/api/productApi";

// const SellerProductsGrid = () => {
//   const [products, setProducts] = useState([]);
//   const navigate = useNavigate();

//   // ✅ Fetch products by sellerId on mount
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const response = await getProductBySeller();
//         console.log(response.products);
//         setProducts(response.products || []);
//       } catch (error) {
//         console.error("Error fetching seller products:", error);
//       }
//     };

//     fetchProducts();
//   }, []);

//   return (
//     <div className="relative p-6">
//       {/* ✅ Sticky Add Product Button */}
//       <button
//         onClick={() => navigate("/product/add")}
//         className="fixed top-20 right-6 z-50 flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-700 transition-all"
//       >
//         <Plus className="h-4 w-4" />
//         Add Product
//       </button>

//       {/* ✅ Product Grid */}
//       {products.length === 0 ? (
//         <div className="text-center text-gray-500 mt-10">No products found.</div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
//           {products.map((product) => (
//             <div
//               key={product._id}
//               onClick={() => navigate(`/seller/product/${product._id}`)} // ✅ Make whole card clickable
//               className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-all cursor-pointer group"
//             >
//               {/* Product Image */}
//               <img
//                 src={product.imageUrl || "/placeholder.png"}
//                 alt={product.title}
//                 className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
//               />

//               {/* Card Content */}
//               <div className="p-4">
//                 <h4 className="font-semibold text-gray-900 truncate">
//                   {product.title}
//                 </h4>
//                 <p className="text-sm text-gray-600">{product.category}</p>

//                 <div className="flex justify-between items-center mt-2">
//                   <span className="font-bold text-gray-800">${product.price}</span>
//                   <span
//                     className={`px-2 py-1 rounded-full text-xs font-medium ${GetStatusColor(
//                       product.status
//                     )}`}
//                   >
//                     {product.status}
//                   </span>
//                 </div>

//                 {/* Action Icons */}
//                 <div
//                   className="flex justify-end gap-2 mt-3"
//                   onClick={(e) => e.stopPropagation()} // ✅ Prevents card click when using icons
//                 >
//                   <Eye
//                     className="h-4 w-4 text-blue-600 cursor-pointer hover:text-blue-800"
//                     onClick={() => navigate(`/seller/productsDetail/get/${product._id}`)}
//                   />
//                   <Edit
//                     className="h-4 w-4 text-gray-600 cursor-pointer hover:text-gray-800"
//                     onClick={() => navigate(`/seller/product/edit/${product._id}`)}
//                   />
//                   <Trash2
//                     className="h-4 w-4 text-red-600 cursor-pointer hover:text-red-800"
//                     onClick={() => navigate(`/products/delete/${product._id}`)}
//                   />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SellerProductsGrid;



"use client";
import React, { useEffect, useState } from "react";
import { Plus, Edit, Trash2, Eye, ArrowUpDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { GetStatusColor } from "@/seller/utils/statusColor";
import { getProductBySeller } from "@/api/productApi";

const SellerProductsTable = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("asc");
  const [status, setStatus] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getProductBySeller();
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
        console.error("Error fetching seller products:", error);
        setProducts([]);
      }
    };

    fetchProducts();
  }, [search, sort, status]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">

      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-lg font-semibold">My Products</h3>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            {/* Status Filter */}
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded text-xs w-full sm:w-auto"
            >
              <option value="">All</option>
              <option value="active">active</option>
              <option value="inactive">inactive</option>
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

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Description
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
                  
                  {/* Product Info */}
                  <td className="px-6 py-4 flex items-center gap-3">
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
                    <span className="font-medium">{prod.title}</span>
                  </td>

                  <td className="px-6 py-4 line-clamp-2 max-w-xs">
                    {prod.description}
                  </td>

                  <td className="px-6 py-4">${prod.price}</td>

                  <td className="px-6 py-4 text-right">
                    <span
                      className={`px-2 py-1 inline-flex text-xs font-semibold rounded-full ${GetStatusColor(
                        prod.status
                      )}`}
                    >
                      {prod.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right flex gap-2 justify-end">
                    
                    <Edit
                      onClick={() =>
                        navigate(`/seller/product/edit/${prod._id}`)
                      }
                      className="h-4 w-4 text-gray-600 cursor-pointer hover:text-indigo-600"
                    />
                    <Trash2
                      onClick={() =>
                        navigate(`/products/delete/${prod._id}`)
                      }
                      className="h-4 w-4 text-red-600 cursor-pointer hover:text-red-700"
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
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

export default SellerProductsTable;
