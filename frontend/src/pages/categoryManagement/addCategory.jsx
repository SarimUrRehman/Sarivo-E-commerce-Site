"use client"
import React, { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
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

import { createCategory, viewMainCategories } from "@/api/categoryApi"
import { useNavigate } from "react-router-dom"

export function AddCategoryForm({ onCancel, onSuccess }) {
  const navigate = useNavigate()
  const [PatCat, setCat] = useState([])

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

  useEffect(() => {
    const ParentCat = async () => {
      try {
        const res = await viewMainCategories()
        const { categories } = res
        setCat(categories || [])
      } catch (error) {
        console.error("Error fetching parent categories:", error)
        setCat([])
      }
    }
    ParentCat()
  }, [])

  const onSubmit = async (data) => {
    try {
      await createCategory(data)
      alert("Category created successfully!")
      form.reset()
      if (onSuccess) onSuccess()
    } catch (error) {
      console.error("Error creating category:", error)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
        <h3 className="text-lg font-semibold">➕ Add New Category</h3>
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
                    className="rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  This is the name customers will see.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Category Description */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-medium">Category Description</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter category description"
                    className="rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500"
                    {...field}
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
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">✅ Active</SelectItem>
                      <SelectItem value="inactive">❌ Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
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
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="main">📂 Main</SelectItem>
                      <SelectItem value="sub">📁 Sub</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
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
                      defaultValue={field.value}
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
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {/* Category Image */}
          <FormField
            control={form.control}
            name="imageUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-medium">Category Image</FormLabel>
                <FormControl>
                  <div className="space-y-3">
                    <Input
                      type="text"
                      placeholder="Enter the image URL"
                      className="rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500"
                      {...field}
                    />
                    {field.value && (
                      <img
                        src={field.value}
                        alt="Category Preview"
                        className="h-20 w-20 object-cover rounded-lg border border-gray-200 shadow-sm"
                      />
                    )}
                  </div>
                </FormControl>
                <FormDescription>
                  Provide an image/logo URL for this category.
                </FormDescription>
                <FormMessage />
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
              Back
            </Button>
            <Button type="submit" className="btn-primary rounded-lg">
              Add Category
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
