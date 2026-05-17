"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { getProductById, updateProduct } from "@/api/productApi";
import { viewAllCategories } from "@/api/categoryApi";
import { getAllBrand } from "@/api/brandApi";

export function UpdateProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));
const role = user?.role;

  const statusOptions = [
    { label: "Active", value: "active" },
    { label: "Inactive", value: "pendingApproval" },
  ];

  const form = useForm({
    defaultValues: {
      title: "",
      description: "",
      price: "",
      categoryId: "",
      brandId: "",
      imageUrl: "",
      status: "",
    },
  });

  // Fetch product + categories + brands
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, brandRes, productRes] = await Promise.all([
          viewAllCategories(),
          getAllBrand(),
          getProductById(id),
        ]);

        console.log("Product API Response:", productRes);

        setCategories(catRes.categories || []);
        setBrands(brandRes.brands || []);

        const product = productRes.product || productRes;

        if (product) {
          form.reset({
            title: product.title || "",
            description: product.description || "",
            price: product.price || "",
            categoryId: product.categoryId?._id || product.categoryId || "",
            brandId: product.brandId?._id || product.brandId || "",
            imageUrl: product.imageUrl || "",
            status: product.status || "active",
          });
        }
      } catch (err) {
        console.error("❌ Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Update product
  const onSubmit = async (data) => {
    try {
      console.log("Updating product:", data);

      await updateProduct(id, data);

      alert("✅ Product updated successfully!");

      const user = JSON.parse(localStorage.getItem("user"));
const role = user?.role;

if (role === "seller") {
  navigate("/seller/products/get");
} else if (role === "admin") {
  navigate("/admin/products/get");
} else {
  navigate("/product/get");
}
    } catch (err) {
      console.error("❌ Error updating:", err);
      alert("Error updating product");
    }
  };

  if (loading) {
    return <div className="p-6 text-gray-600">Loading product...</div>;
  }

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
      <h2 className="text-xl font-semibold mb-6">Edit Product</h2>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6 max-w-lg mx-auto"
        >
          {/* Title */}
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product Title</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Enter product title" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Description */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Enter description" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Price */}
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Price</FormLabel>
                <FormControl>
                  <Input type="number" {...field} placeholder="Enter price" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Category */}
          <FormField
            control={form.control}
            name="categoryId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                  </FormControl>

                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat._id} value={cat._id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Brand */}
          <FormField
            control={form.control}
            name="brandId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Brand</FormLabel>

                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select brand" />
                    </SelectTrigger>
                  </FormControl>

                  <SelectContent>
                    {brands.map((brand) => (
                      <SelectItem key={brand._id} value={brand._id}>
                        {brand.brandName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <FormMessage />
              </FormItem>
            )}
          />

          {/* Status */}
          {role === "admin" && (
  <FormField
    control={form.control}
    name="status"
    render={({ field }) => (
      <FormItem>
        <FormLabel>Status</FormLabel>

        <Select value={field.value} onValueChange={field.onChange}>
          <FormControl>
            <SelectTrigger>
              <SelectValue placeholder="Select Status" />
            </SelectTrigger>
          </FormControl>

          <SelectContent>
            {statusOptions.map((status) => (
              <SelectItem key={status.value} value={status.value}>
                {status.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <FormMessage />
      </FormItem>
    )}
  />
)}

          {/* Image */}
          <FormField
            control={form.control}
            name="imageUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Image URL</FormLabel>
                <FormControl>
                  <div className="space-y-3">
                    <Input {...field} placeholder="Enter image URL" />

                    {field.value && (
                      <img
                        src={field.value}
                        alt="Preview"
                        className="h-24 w-24 object-cover rounded-md border"
                      />
                    )}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Buttons */}
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/product/get")}
            >
              Cancel
            </Button>

            <Button type="submit">Update Product</Button>
          </div>
        </form>
      </Form>
    </div>
  );
}