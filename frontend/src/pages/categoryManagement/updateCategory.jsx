"use client"
import React, { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  viewByCategory,
  updateCategory,
  viewMainCategories,
} from "@/api/categoryApi"

export function UpdateCategoryForm() {
  const navigate = useNavigate()
  const { id } = useParams() // categoryId from route param
  const [PatCat, setCat] = useState([])
  const [loading, setLoading] = useState(true)

  const form = useForm({
    defaultValues: {
      name: "",
      description: "",
      status: "active",
      categoryType: "",
      parentCategory: "",
      imageUrl: "",
    },
  })

  // Load parent categories
  useEffect(() => {
    const fetchParentCategories = async () => {
      try {
        const res = await viewMainCategories()
        const { categories } = res
        setCat(categories || [])
      } catch (error) {
        console.error("Error fetching parent categories:", error)
        setCat([])
      }
    }
    fetchParentCategories()
  }, [])

  // Load category details
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await viewByCategory(id)
        const { category } = res
        if (category) {
          form.reset({
            name: category.name || "",
            description: category.description || "",
            status: category.status || "active",
            categoryType: category.categoryType || "",
            parentCategory: category.parentCategory?._id || "",
            imageUrl: category.imageUrl || "",
          })
        }
      } catch (error) {
        console.error("Error fetching category:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchCategory()
  }, [id, form])

  const onSubmit = async (data) => {
    try {
      await updateCategory(id, data)
      alert("Category updated successfully!")
      navigate("/admin")
    } catch (error) {
      console.error("Error updating category:", error)
    }
  }

  if (loading) {
    return <div className="p-6">Loading category...</div>
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
        <h3 className="text-lg font-semibold">✏️ Update Category</h3>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6 max-w-lg mx-auto"
        >
          {/* Category Name */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-medium">Category Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter category name"
                    {...field}
                    className="rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500"
                  />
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
                <FormLabel className="font-medium">Description</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter category description"
                    {...field}
                    className="rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Status */}
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-medium">Status</FormLabel>
                <FormControl>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">✅ Active</SelectItem>
                      <SelectItem value="inactive">❌ Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
              </FormItem>
            )}
          />

          {/* Category Type */}
          <FormField
            control={form.control}
            name="categoryType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-medium">Category Type</FormLabel>
                <FormControl>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="main">📂 Main</SelectItem>
                      <SelectItem value="sub">📁 Sub</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
              </FormItem>
            )}
          />

          {/* Parent Category (only if sub) */}
          {form.watch("categoryType") === "sub" && (
            <FormField
              control={form.control}
              name="parentCategory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-medium">Parent Category</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      disabled={PatCat.length === 0}
                    >
                      <SelectTrigger className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500">
                        <SelectValue placeholder="Select parent category" />
                      </SelectTrigger>
                      <SelectContent>
                        {PatCat.map((cats) => (
                          <SelectItem key={cats._id} value={cats._id}>
                            {cats.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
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
                <FormLabel className="font-medium">Image</FormLabel>
                <FormControl>
                  <div className="space-y-3">
                    <Input
                      type="text"
                      placeholder="Enter the image URL"
                      {...field}
                      className="rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500"
                    />
                    {field.value && (
                      <img
                        src={field.value}
                        alt="Preview"
                        className="h-20 w-20 object-cover rounded-lg border border-gray-200 shadow-sm"
                      />
                    )}
                  </div>
                </FormControl>
                <FormDescription>Provide an image/logo URL.</FormDescription>
              </FormItem>
            )}
          />

          {/* Buttons */}
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/admin")}
              className="rounded-lg"
            >
              Cancel
            </Button>
            <Button type="submit" className="btn-primary rounded-lg">
              Update Category
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
