"use client"
import React from "react"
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
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

import { createBrand } from "@/api/brandApi"
import { useNavigate } from "react-router-dom"

export function AddBrandForm({ onCancel, onSuccess }) {
  const navigate = useNavigate();
  const form = useForm({
    defaultValues: {
      name: "",
      image: "",
    },
  })

  const onSubmit = async (data) => {
    try {
      console.log(data);
      const res = await createBrand(data);
      const {message} = res;

      alert("Brand created successfully!")

      form.reset();
      if (onSuccess) onSuccess() // parent (dashboard) ko inform karo
    } catch (error) {
      console.error("Error creating brand:", error)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 mb-6 gap-4">
        <h3 className="text-lg font-semibold">Add New Brand</h3>
      </div>

      {/* Form Body */}
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6 max-w-full sm:max-w-lg mx-auto"
        >
          {/* Brand Name */}
          <FormField
            control={form.control}
            name="brandName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Brand Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter brand name" {...field} />
                </FormControl>
                <FormDescription>
                  This is the name customers will see.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Brand Logo */}
          <FormField
            control={form.control}
            name="brandLogo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Brand Logo</FormLabel>
                 <FormControl>
        <div className="space-y-3">
          {/* Input for URL */}
          <input
            type="text"
            placeholder="Enter the image URL"
            className="input"
            {...field}
          />

          {/* Preview Image */}
          {field.value && (
            <img
              src={field.value}
              alt="Brand Logo Preview"
              className="h-20 w-20 object-cover rounded border"
            />
          )}
        </div>
      </FormControl>
                <FormDescription>Brand logo / image URL.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={()=>navigate('/admin')} // cancel par list wapas dikhao
              className="w-full sm:w-auto"
            >
              Back
            </Button>
            <Button type="submit" className="btn-primary w-full sm:w-auto">
              Add Brand
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
