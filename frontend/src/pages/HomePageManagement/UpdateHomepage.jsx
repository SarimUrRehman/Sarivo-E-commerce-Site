import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Select from "react-select";

import { viewAllCategories } from "@/api/categoryApi";
import { GetAllUser } from "@/api/userApi";
import { viewProduct } from "@/api/productApi";
import { getHomepageById, updateHomepage } from "@/api/homepageApi"; // new api functions

const UpdateHomepage = () => {
  const { id } = useParams(); // get homepage config id from route
  const navigate = useNavigate();

  const [banners, setBanners] = useState([{ imageUrl: "", link: "" }]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [featuredCategories, setFeaturedCategories] = useState([]);
  const [featuredSellers, setFeaturedSellers] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [trendingNow, setTrendingNow] = useState([]);

  const fetchData = async () => {
    try {
      const [prodRes, catRes, userRes] = await Promise.all([
        viewProduct(null, null, null, null, null, null, null, 1, 100),
        viewAllCategories(),
        GetAllUser(),
      ]);

      setProducts(prodRes.products || []);
      setCategories(catRes.categories || []);
      setUsers(userRes.users || []);
    } catch (error) {
      console.error("Error fetching dropdown data:", error);
    }
  };

  // Load existing homepage config
  const loadHomepage = async () => {
    try {
      const res = await getHomepageById(id);
      const data = res.homepage;

      if (!data) return;

      setBanners(data.banners || []);

      setFeaturedProducts(
        data.featuredProducts?.map((p) => ({
          value: p._id,
          label: p.title,
        })) || []
      );
      setFeaturedCategories(
        data.featuredCategories?.map((c) => ({
          value: c._id,
          label: c.name,
        })) || []
      );
      setFeaturedSellers(
        data.featuredSellers?.map((s) => ({
          value: s._id,
          label: s.username,
        })) || []
      );
      setNewArrivals(
        data.newArrivals?.map((n) => ({
          value: n._id,
          label: n.title,
        })) || []
      );
      setTrendingNow(
        data.trendingNow?.map((t) => ({
          value: t._id,
          label: t.title,
        })) || []
      );
    } catch (error) {
      console.error("Error loading homepage config:", error);
    }
  };

  useEffect(() => {
    fetchData();
    loadHomepage();
  }, [id]);

  const handleBannerChange = (index, field, value) => {
    const updated = [...banners];
    updated[index][field] = value;
    setBanners(updated);
  };

  const addBanner = () => {
    setBanners([...banners, { imageUrl: "", link: "" }]);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const updateData = {
      banners,
      featuredProducts: featuredProducts.map((p) => p.value),
      featuredCategories: featuredCategories.map((c) => c.value),
      featuredSellers: featuredSellers.map((s) => s.value),
      newArrivals: newArrivals.map((n) => n.value),
      trendingNow: trendingNow.map((t) => t.value),
    };

    await updateHomepage(id, updateData);

    alert("Homepage configuration updated successfully!");
    navigate("/admin/homepage");
  } catch (error) {
    console.error("Error updating homepage:", error);
  }
};


  const mapOptions = (data, labelKey = "title") =>
    data.map((item) => ({
      value: item._id,
      label: item[labelKey],
    }));

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Update Homepage Configuration</h2>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl shadow-md">
        {/* Banners */}
        <div>
          <label className="font-semibold">Banners</label>
          {banners.map((banner, index) => (
            <div key={index} className="flex gap-3 mt-2 items-center">
              <input
                type="text"
                placeholder="Image URL"
                value={banner.imageUrl}
                onChange={(e) => handleBannerChange(index, "imageUrl", e.target.value)}
                className="border p-2 flex-1 rounded-lg"
              />
              <input
                type="text"
                placeholder="Link (optional)"
                value={banner.link}
                onChange={(e) => handleBannerChange(index, "link", e.target.value)}
                className="border p-2 flex-1 rounded-lg"
              />
              {banner.imageUrl && (
                <img
                  src={banner.imageUrl}
                  alt="banner-preview"
                  className="w-16 h-10 rounded-md object-cover border"
                />
              )}
            </div>
          ))}
          <button type="button" onClick={addBanner} className="mt-2 text-blue-600">
            + Add Banner
          </button>
        </div>

        {/* Dropdowns */}
        <div>
          <label className="font-semibold">Featured Products</label>
          <Select
            isMulti
            value={featuredProducts}
            options={mapOptions(products, "title")}
            onChange={setFeaturedProducts}
            className="mt-1"
          />
        </div>

        <div>
          <label className="font-semibold">Featured Categories</label>
          <Select
            isMulti
            value={featuredCategories}
            options={mapOptions(categories, "name")}
            onChange={setFeaturedCategories}
            className="mt-1"
          />
        </div>

        <div>
          <label className="font-semibold">Featured Sellers</label>
          <Select
            isMulti
            value={featuredSellers}
            options={mapOptions(users, "username")}
            onChange={setFeaturedSellers}
            className="mt-1"
          />
        </div>

        <div>
          <label className="font-semibold">New Arrivals</label>
          <Select
            isMulti
            value={newArrivals}
            options={mapOptions(products, "title")}
            onChange={setNewArrivals}
            className="mt-1"
          />
        </div>

        <div>
          <label className="font-semibold">Trending Now</label>
          <Select
            isMulti
            value={trendingNow}
            options={mapOptions(products, "title")}
            onChange={setTrendingNow}
            className="mt-1"
          />
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
        >
          Update Configuration
        </button>
      </form>
    </div>
  );
};

export default UpdateHomepage;
