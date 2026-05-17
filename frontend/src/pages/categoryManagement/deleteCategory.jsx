"use client"
import React, { useEffect, useState } from "react"
import { Table, TableBody, TableHead, TableHeader, TableRow, TableCell } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { useParams, useNavigate } from "react-router-dom"
import { deleteCategory, viewByCategory } from "@/api/categoryApi"

export function DeleteCategoryPage() {
  const [category, setCategory] = useState(null)
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await viewByCategory(id) // should return { category }
        setCategory(res.category)
      } catch (error) {
        console.log(error)
      }
    }
    if (id) fetchCategory()
  }, [id])

  const DeleteHandler = async () => {
    try {
      await deleteCategory(id)
      alert("Category deleted successfully!")
      navigate("/admin")
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">
        Are you sure you want to delete this category?
      </h2>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Category Name</TableHead>
            <TableHead>Category Image</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {category && (
            <TableRow key={category._id}>
              <TableCell>{category.name}</TableCell>
              <TableCell>
                {category.imageUrl ? (
                  <img
                    src={category.imageUrl}
                    alt={category.name}
                    className="h-10 object-cover rounded"
                  />
                ) : (
                  "No Image"
                )}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <div className="mt-4 flex gap-2">
        <Button variant="destructive" onClick={DeleteHandler}>
          Delete
        </Button>
        <Button variant="outline" onClick={() => navigate("/admin")}>
          Cancel
        </Button>
      </div>
    </div>
  )
}
