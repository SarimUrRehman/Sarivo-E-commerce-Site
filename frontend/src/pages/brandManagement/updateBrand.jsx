"use client"
import React, { useEffect } from "react"
import { useForm } from "react-hook-form"
import { useParams , useNavigate } from "react-router-dom"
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

import { updateBrand } from "@/api/brandApi"

export function UpdateBrandForm() {
  const { id } = useParams() 
  const navigate = useNavigate();
  const form = useForm({
    defaultValues: {
      brandName: "",
      brandLogo: "",
    },
  })

  const onSubmit = async (data) => {
    try {
      console.log("Form Data:", data)
      const res = await updateBrand(id, data)
      console.log(res);
      const {Brand} = res;
      alert("Brand updated successfully!")
    } catch (error) {
      console.error("Error updating brand:", error)
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 max-w-md mx-auto p-4"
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
        {/* Submit Button */}
        <div className="flex justify-end gap-3 padding-left-8">
          <Button
                      type="button"
                      variant="outline"
                      onClick={()=>navigate('/admin')} // cancel par list wapas dikhao
                    >
                      Back
                    </Button>
        <Button type="submit" className="w-full">
          Update Brand
        </Button>
        </div>
        
      </form>
    </Form>
  )
}
