import React, { useState, useEffect } from "react";
import { createHomepage } from "@/api/homepageApi";
import { useNavigate } from "react-router-dom";
import Select from "react-select";

import { viewAllCategories } from "@/api/categoryApi";
import { getAllBrand } from "@/api/brandApi";
import { viewProduct } from "@/api/productApi";
// for fetching products/categories/users

const CreateHomepage = () => {
  const navigate = useNavigate();

  const [banners, setBanners] = useState([{ imageUrl: "", link: "" }]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands , setBrands] = useState([]);


  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [featuredCategories, setFeaturedCategories] = useState([]);
  const [featuredBrands, setFeaturedBrands] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [trendingNow, setTrendingNow] = useState([]);

  const fetchData = async () => {
    try {
      const [prodRes, catRes,brandRes] = await Promise.all([
        viewProduct(null, null, null, null, null, null, null, 1, 100),
        
        viewAllCategories(),
        getAllBrand(),
        
      ]);

      setProducts(prodRes.products || []);
      setCategories(catRes.categories || []);
      console.log(brandRes.brands)
      setBrands(brandRes.brands || []);
     
    } catch (error) {
      console.error("Error fetching dropdown data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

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
      await createHomepage(
        banners,
        featuredProducts.map((p) => p.value),
        featuredCategories.map((c) => c.value),
        featuredBrands.map((c)=>c.value),
        newArrivals.map((n) => n.value),
        trendingNow.map((t) => t.value)
      );
      alert("Homepage configuration created successfully!");
      navigate("/admin/homepage");
    } catch (error) {
      console.error("Error creating homepage:", error);
    }
  };

  const mapOptions = (data, labelKey = "title") =>
    data.map((item) => ({
      value: item._id,
      label: item[labelKey],
    }));

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Create Homepage Configuration</h2>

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
            options={mapOptions(products, "title")}
            onChange={setFeaturedProducts}
            className="mt-1"
          />
        </div>

        <div>
          <label className="font-semibold">Featured Categories</label>
          <Select
            isMulti
            options={mapOptions(categories, "name")}
            onChange={setFeaturedCategories}
            className="mt-1"
          />
        </div>

        <div>
  <label className="font-semibold">Featured Brands</label>
  <Select
    isMulti
    value={featuredBrands}
    options={mapOptions(brands, "brandName")}  
    onChange={setFeaturedBrands}
    className="mt-1"
  />
</div>
        

        <div>
          <label className="font-semibold">New Arrivals</label>
          <Select
            isMulti
            options={mapOptions(products, "title")}
            onChange={setNewArrivals}
            className="mt-1"
          />
        </div>

        <div>
          <label className="font-semibold">Trending Now</label>
          <Select
            isMulti
            options={mapOptions(products, "title")}
            onChange={setTrendingNow}
            className="mt-1"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Save Configuration
        </button>
      </form>
    </div>
  );
};

export default CreateHomepage;
