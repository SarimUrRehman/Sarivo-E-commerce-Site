import React, { useEffect, useState } from "react";
import { Plus, Edit, Trash2, ArrowUpDown } from "lucide-react";
import { GetStatusColor } from "../../admin/utils/statusColor";
import { getAllBrand } from "@/api/brandApi";
import { useNavigate } from "react-router-dom";

const GetBrandTable = () => {
  const [brands, setBrands] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [statusFilter, setStatusFilter] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBrand = async () => {
      try {
        // ✅ pass values separately instead of one object
        const res = await getAllBrand(statusFilter, searchTerm, sortOrder);
        setBrands(res.brands || []);
      } catch (error) {
        console.error("Error fetching brands:", error);
        setBrands([]);
      }
    };
    fetchBrand();
  }, [statusFilter, searchTerm, sortOrder]); // ✅ now also reacts to statusFilter

  const EditHandler = (id) => {
    navigate(`/brand/${id}`);
  };

  const RemoveHandler = (id) => {
    navigate(`/brand/delete/${id}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      <div className="p-4 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-lg font-semibold">Brand Management</h3>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            {/* Status dropdown */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded text-xs w-full sm:w-auto"
            >
              <option value="">All</option>
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>

            {/* Search bar */}
            <input
              type="text"
              placeholder="Search brands..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded text-xs w-full sm:w-auto"
            />

            {/* Sort toggle */}
            <button
              onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              className="p-1.5 border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-1 w-full sm:w-auto"
            >
              <ArrowUpDown className="h-3 w-3 text-gray-600" />
              <span className="text-xs">{sortOrder === "asc" ? "Asc" : "Desc"}</span>
            </button>

            {/* Add Brand */}
            <button
              onClick={() => navigate("/brand/add")}
              className="bg-black text-white px-3 py-1.5 rounded flex items-center gap-1 text-xs hover:bg-gray-800 transition-all w-full sm:w-auto"
            >
              <Plus className="h-3 w-3" />
              Add Brand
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
                Brand Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Brand Logo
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
            {brands.length > 0 ? (
              brands.map((brand) => (
                <tr key={brand._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{brand.brandName}</td>
                  <td className="px-6 py-4">
                    {brand.brandLogo ? (
                      <img
                        src={brand.brandLogo}
                        alt={brand.brandName}
                        className="h-12 w-12 object-cover rounded border"
                      />
                    ) : (
                      <span className="text-gray-400">No Logo</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 inline-flex text-xs font-semibold rounded-full ${GetStatusColor(
                        brand.status
                      )}`}
                    >
                      {brand.status === true ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right flex gap-2 justify-end">
                    <Edit
                      onClick={() => EditHandler(brand._id)}
                      className="h-4 w-4 text-gray-600 cursor-pointer"
                    />
                    <Trash2
                      onClick={() => RemoveHandler(brand._id)}
                      className="h-4 w-4 text-red-600 cursor-pointer"
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                  No brands found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GetBrandTable;
