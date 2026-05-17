"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import { createPromotion } from "@/api/promotionApi";
import { viewProduct } from "@/api/productApi";
import { viewAllCategories } from "@/api/categoryApi";
import { GetAllUser } from "@/api/userApi";

const CreatePromotion = () => {
  const navigate = useNavigate();

  const form = useForm({
    defaultValues: {
      title: "",
      code: "",
      discountType: "",
      discountValue: "",
      validFrom: "",
      validTo: "",
      appliesTo: "all",
      targetId: "",
      appliesToRef: "",
    },
  });

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🧠 Fetch products, categories, or sellers dynamically
  useEffect(() => {
    const fetchData = async () => {
      const selected = form.watch("appliesTo");
      setLoading(true);

      try {
        if (selected === "product") {
          const res = await viewProduct();
          setProducts(res.products || []);
        } else if (selected === "category") {
          const res = await viewAllCategories();
          setCategories(res.categories || []);
        } else if (selected === "seller") {
          const res = await GetAllUser();
          const onlySellers = res.users?.filter((u) => u.role === "seller");
          setSellers(onlySellers || []);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [form.watch("appliesTo")]);

  // 🧾 Submit form
  const onSubmit = async (data) => {
    try {
      await createPromotion(
        data.title,
        data.code,
        data.discountType,
        data.discountValue,
        data.validFrom,
        data.validTo,
        data.appliesTo,
        data.targetId,
        data.appliesToRef
      );
      alert("Promotion created successfully!");
      form.reset();
      navigate("/admin/promotions");
    } catch (error) {
      console.error("Error creating promotion:", error);
      alert("Error creating promotion");
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm"
      >
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Create Promotion
        </h2>

        {/* Title */}
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Promotion Title</FormLabel>
              <FormControl>
                <Input placeholder="Enter promotion title" {...field} />
              </FormControl>
              <FormDescription>
                The title displayed for this promotion.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* Promo Code */}
<FormField
  control={form.control}
  name="code"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Promo Code</FormLabel>
      <FormControl>
        <Input
          placeholder="e.g. SAVE20"
          {...field}
          onChange={(e) =>
            field.onChange(e.target.value.toUpperCase())
          }
        />
      </FormControl>
      <FormDescription>
        This code users will enter on the cart page.
      </FormDescription>
      <FormMessage />
    </FormItem>
  )}
/>


        {/* Discount Type */}
        <FormField
          control={form.control}
          name="discountType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Discount Type</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select discount type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage</SelectItem>
                    <SelectItem value="fixed">Fixed</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormDescription>
                Choose how the discount is calculated.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Discount Value */}
        <FormField
          control={form.control}
          name="discountValue"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Discount Value</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Enter discount value"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Example: 10 for 10% or $10 off.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Valid From */}
        <FormField
          control={form.control}
          name="validFrom"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Valid From</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Valid To */}
        <FormField
          control={form.control}
          name="validTo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Valid To</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Applies To */}
        <FormField
          control={form.control}
          name="appliesTo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Applies To</FormLabel>
              <FormControl>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  defaultValue="all"
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select target type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="product">Product</SelectItem>
                    <SelectItem value="category">Category</SelectItem>
                    <SelectItem value="seller">Seller</SelectItem>
                    <SelectItem value="brand">Brand</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormDescription>
                Define where this promotion applies.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Conditional Dropdowns for Target */}
        {form.watch("appliesTo") !== "all" && (
          <>
            <FormField
              control={form.control}
              name="targetId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {`Select ${form.watch("appliesTo")}`}
                  </FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value);
                        if (form.watch("appliesTo") === "product")
                          form.setValue("appliesToRef", "Product");
                        else if (form.watch("appliesTo") === "category")
                          form.setValue("appliesToRef", "Category");
                        else if (form.watch("appliesTo") === "seller")
                          form.setValue("appliesToRef", "User");
                      }}
                      value={field.value}
                    >
                      <SelectTrigger>
                        <SelectValue
                          placeholder={
                            loading
                              ? "Loading..."
                              : `Select ${form.watch("appliesTo")}`
                          }
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {form.watch("appliesTo") === "product" &&
                          products.map((p) => (
                            <SelectItem key={p._id} value={p._id}>
                              {p.title}
                            </SelectItem>
                          ))}
                        {form.watch("appliesTo") === "category" &&
                          categories.map((c) => (
                            <SelectItem key={c._id} value={c._id}>
                              {c.name}
                            </SelectItem>
                          ))}
                        {form.watch("appliesTo") === "seller" &&
                          sellers.map((s) => (
                            <SelectItem key={s._id} value={s._id}>
                              {s.name || s.email}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        )}

        {/* Submit */}
        <Button type="submit" className="w-full">
          Create Promotion
        </Button>
      </form>
    </Form>
  );
};

export default CreatePromotion;
