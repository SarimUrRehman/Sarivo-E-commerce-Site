import React, { useEffect, useState } from "react";
import { Plus, Edit, Trash2, ArrowUpDown } from "lucide-react";
import { GetStatusColor } from "../../admin/utils/statusColor";
import { useNavigate } from "react-router-dom";
import { viewAllCategories } from "@/api/categoryApi";

const GetCategoryTable = () => {
  const [categories, setCategories] = useState([]);
  const [search, setSearchTerm] = useState("");
  const [sort, setSortOrder] = useState("asc");
  const [status, setStatusFilter] = useState("");
  const [categoryType, setCategoryType] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await viewAllCategories(
          status,
          search,
          sort,
          categoryType
        );
        console.log(res)
        setCategories(res.categories);
      } catch (error) {
        console.error("Error fetching categories:", error);
        setCategories([]);
      }
    };
    fetchCategories();
  }, [status, search, sort, categoryType]);

  const EditHandler = (id) => {
    navigate(`/admin/category/update/${id}`);
  };

  const RemoveHandler = (id) => {
    navigate(`/admin/category/delete/${id}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      <div className="p-4 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-lg font-semibold">Category Management</h3>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            {/* Status dropdown */}
            <select
              value={status}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded text-xs w-full sm:w-auto"
            >
              <option value="">All</option>
              <option value="active">active</option>
              <option value="inactive">inactive</option>
            </select>

            {/* CategoryType dropdown */}
            <select
              value={categoryType}
              onChange={(e) => setCategoryType(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded text-xs w-full sm:w-auto"
            >
              <option value="">All</option>
              <option value="main">Main</option>
              <option value="sub">Sub</option>
            </select>

            {/* Search bar */}
            <input
              type="text"
              placeholder="Search categories..."
              value={search}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded text-xs w-full sm:w-auto"
            />

            {/* Sort toggle */}
            <button
              onClick={() => setSortOrder(sort === "asc" ? "desc" : "asc")}
              className="p-1.5 border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-1 w-full sm:w-auto"
            >
              <ArrowUpDown className="h-3 w-3 text-gray-600" />
              <span className="text-xs">{sort === "asc" ? "Asc" : "Desc"}</span>
            </button>

            {/* Add Category */}
            <button
              onClick={() => navigate("/admin/category/add")}
              className="bg-black text-white px-3 py-1.5 rounded flex items-center gap-1 text-xs hover:bg-gray-800 transition-all w-full sm:w-auto"
            >
              <Plus className="h-3 w-3" />
              Add Category
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto scrollbar-hide">
        <table className="w-full min-w-[900px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Category Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Category Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Category Image
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Category Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Parent Category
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
            {categories.length > 0 ? (
              categories.map((cat) => (
                <tr key={cat._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{cat.name}</td>
                  <td className="px-6 py-4">{cat.description}</td>
                  <td className="px-6 py-4">
                    {cat.imageUrl ? (
                      <img
                        src={cat.imageUrl}
                        alt={cat.name}
                        className="h-12 w-12 object-cover rounded border"
                      />
                    ) : (
                      <span className="text-gray-400">No Image</span>
                    )}
                  </td>
                  <td className="px-6 py-4">{cat.categoryType}</td>
                  <td className="px-6 py-4">
                    {cat.categoryType === "sub"
                      ? cat.parentCategory?.name || "-"
                      : "-"}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span
                      className={`px-2 py-1 inline-flex text-xs font-semibold rounded-full ${GetStatusColor(
                        cat.status
                      )}`}
                    >
                      {cat.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right flex gap-2 justify-end">
                    <Edit
                      onClick={() => EditHandler(cat._id)}
                      className="h-4 w-4 text-gray-600 cursor-pointer"
                    />
                    <Trash2
                      onClick={() => RemoveHandler(cat._id)}
                      className="h-4 w-4 text-red-600 cursor-pointer"
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="px-6 py-4 text-center text-gray-500"
                >
                  No categories found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GetCategoryTable;
