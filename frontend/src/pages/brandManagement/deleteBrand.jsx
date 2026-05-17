"use client"
import React, { useEffect, useState } from "react"
import { Table, TableBody, TableHead, TableHeader, TableRow, TableCell } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { useParams, useNavigate } from "react-router-dom"
import { deleteBrand, getBrandById } from "@/api/brandApi"

export function DeleteBrandPage() {
  const [brand, setBrand] = useState(null)
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchBrand = async () => {
      try {
        const res = await getBrandById(id)
        console.log(res)
        setBrand(res.brands)
        console.log(brand)
      } catch (error) {
        console.log(error)
      }
    }
    if (id) fetchBrand()
  }, [id])

  const DeleteHandler = async () => {
    try {
      await deleteBrand(id)
      alert("Brand deleted successfully!")
      navigate("/admin")
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Are you sure you want to delete this brand?</h2>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Brand Name</TableHead>
            <TableHead>Brand Logo</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {brand && (
            <TableRow key={brand._id}>
              <TableCell>{brand.brandName}</TableCell>
              <TableCell>
                <img src={brand.brandLogo} alt={brand.brandName} className="h-10" />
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
