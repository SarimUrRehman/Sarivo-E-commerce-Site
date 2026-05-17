import React, { useEffect, useState } from "react";
import { getPromotionById, updatePromotion } from "@/api/promotionApi";
import { viewProduct } from "@/api/productApi";
import { viewAllCategories } from "@/api/categoryApi";
import { GetAllUser } from "@/api/userApi";
import { useNavigate, useParams } from "react-router-dom";

const UpdatePromotion = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [promotion, setPromotion] = useState({
    title: "",
    discountType: "",
    discountValue: "",
    validFrom: "",
    validTo: "",
    appliesTo: "all",
    targetId: "",
    appliesToRef: "",
  });

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [sellers, setSellers] = useState([]);

  // 🧠 Fetch promotion by ID
  useEffect(() => {
    const fetchPromotion = async () => {
      try {
        const res = await getPromotionById(id);
        if (res?.promotion) {
          const data = res.promotion;
          setPromotion({
            title: data.title || "",
            discountType: data.discountType || "",
            discountValue: data.discountValue || "",
            validFrom: data.validFrom ? data.validFrom.split("T")[0] : "",
            validTo: data.validTo ? data.validTo.split("T")[0] : "",
            appliesTo: data.appliesTo || "all",
            targetId: data.targetId || "",
            appliesToRef: data.appliesToRef || "",
          });
        }
      } catch (err) {
        console.error("Error fetching promotion:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPromotion();
  }, [id]);

  // 🧩 Fetch data for dropdowns
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes, sellerRes] = await Promise.all([
          viewProduct(),
          viewAllCategories(),
          GetAllUser(),
        ]);
        setProducts(prodRes.products || []);
        setCategories(catRes.categories || []);
        setSellers(sellerRes.users || []);
      } catch (err) {
        console.error("Error loading dropdown data:", err);
      }
    };
    fetchData();
  }, []);

  // 📝 Handle change
  const handleChange = (e) => {
    setPromotion({ ...promotion, [e.target.name]: e.target.value });
  };

  // 💾 Handle update
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const updateData = { ...promotion };
      await updatePromotion(id, updateData);
      alert("Promotion updated successfully!");
      navigate("/admin/promotions");
    } catch (err) {
      console.error("Error updating promotion:", err);
      alert("Error updating promotion");
    }
  };

  if (loading)
    return <div className="p-6 text-center">Loading promotion...</div>;

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white rounded-xl shadow-sm">
      <h2 className="text-xl font-bold mb-4">Update Promotion</h2>
      <form onSubmit={handleUpdate} className="grid gap-4">
        {/* Title */}
        <input
          name="title"
          value={promotion.title}
          onChange={handleChange}
          placeholder="Title"
          className="border p-2 rounded"
          required
        />

        {/* Discount Type */}
        <select
          name="discountType"
          value={promotion.discountType}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Discount Type</option>
          <option value="percentage">Percentage</option>
          <option value="fixed">Fixed</option>
        </select>

        {/* Discount Value */}
        <input
          name="discountValue"
          type="number"
          value={promotion.discountValue}
          onChange={handleChange}
          placeholder="Discount Value"
          className="border p-2 rounded"
          required
        />

        {/* Valid Dates */}
        <div>
          <label className="block font-semibold">Valid From</label>
          <input
            name="validFrom"
            type="date"
            value={promotion.validFrom}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
        </div>

        <div>
          <label className="block font-semibold">Valid To</label>
          <input
            name="validTo"
            type="date"
            value={promotion.validTo}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
        </div>

        {/* Applies To */}
        <select
          name="appliesTo"
          value={promotion.appliesTo}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="all">All</option>
          <option value="product">Product</option>
          <option value="category">Category</option>
          <option value="seller">Seller</option>
        </select>

        {/* Conditional Dropdowns */}
        {promotion.appliesTo === "product" && (
          <select
            name="targetId"
            value={promotion.targetId}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option value="">Select Product</option>
            {products.map((p) => (
              <option key={p._id} value={p._id}>
                {p.title}
              </option>
            ))}
          </select>
        )}

        {promotion.appliesTo === "category" && (
          <select
            name="targetId"
            value={promotion.targetId}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        )}

        {promotion.appliesTo === "seller" && (
          <select
            name="targetId"
            value={promotion.targetId}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option value="">Select Seller</option>
            {sellers
              .filter((s) => s.role === "seller")
              .map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name || s.email}
                </option>
              ))}
          </select>
        )}

        {/* Buttons */}
        <div className="flex justify-between mt-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Update Promotion
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/promotions")}
            className="bg-gray-300 text-black px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdatePromotion;
