import React, { useEffect, useState } from "react";
import { getHomepage , deleteHomepage } from "@/api/homepageApi";
import { useNavigate } from "react-router-dom";
import { Plus, Edit, Trash2, RefreshCcw } from "lucide-react";

const HomePageList = () => {
  const [homepage, setHomepage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchHomepage = async () => {
     console.log("fetchHomepage called ");
    try {
      setLoading(true);
      console.log("Starting API call...");
const response = await getHomepage();
console.log("Homepage API Response:", response);
      setHomepage(response.homepage);
    } catch (error) {
      console.error("Error fetching homepage config:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this homepage config?")) return;
    try {
      await deleteHomepage(id);
      fetchHomepage();
    } catch (error) {
      console.error("Error deleting homepage:", error);
    }
  };

  useEffect(() => {
    fetchHomepage();
  }, []);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Homepage Management</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("/admin/homepage/create")}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
          >
            <Plus size={18} /> Add New
          </button>
          <button
            onClick={fetchHomepage}
            className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300"
          >
            <RefreshCcw size={18} /> Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : homepage ? (
        <div className="bg-white shadow-md rounded-xl p-4">
          <h2 className="text-lg font-semibold mb-2">Homepage Configuration</h2>

          <div className="mb-3">
            <strong>Banners:</strong>
            <div className="flex flex-wrap gap-2 mt-2">
              {homepage.banners?.map((b, i) => (
                <img
                  key={i}
                  src={b.imageUrl}
                  alt={`Banner ${i + 1}`}
                  className="w-32 h-20 object-cover rounded-md border"
                />
              ))}
            </div>
          </div>

          <div className="mb-2">
            <p><strong>Featured Products:</strong> {homepage.featuredProducts?.length}</p>
            <p><strong>Featured Categories:</strong> {homepage.featuredCategories?.length}</p>
            <p><strong>Featured Sellers:</strong> {homepage.featuredSellers?.length}</p>
            <p><strong>New Arrivals:</strong> {homepage.newArrivals?.length}</p>
            <p><strong>Trending Now:</strong> {homepage.trendingNow?.length}</p>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={() => navigate(`/admin/homepage/update/${homepage._id}`)}
              className="flex items-center gap-1 bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700"
            >
              <Edit size={16} /> Edit
            </button>
            <button
              onClick={() => handleDelete(homepage._id)}
              className="flex items-center gap-1 bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700"
            >
              <Trash2 size={16} /> Delete
            </button>
          </div>
        </div>
      ) : (
        <p>No homepage configuration found.</p>
      )}
    </div>
  );
};

export default HomePageList;
