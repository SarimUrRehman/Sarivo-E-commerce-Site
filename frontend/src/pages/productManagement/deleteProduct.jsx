"use client"
import React, { useEffect, useState } from "react"
import {
Table,
TableBody,
TableHead,
TableHeader,
TableRow,
TableCell,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { useParams, useNavigate } from "react-router-dom"
import { getProductById , deleteProduct } from "@/api/productApi"

const  DeleteProductPage=()=> {
const [product, setProduct] = useState([])
const { id } = useParams()
const navigate = useNavigate()

// Fetch product details by ID
useEffect(() => {
const fetchProduct = async () => {
try {
const res = await getProductById(id)
 console.log(res.product);
setProduct(res.product || res)
} catch (error) {
console.error("Error fetching product:", error)
}
}
if (id) fetchProduct()
}, [id])

// Handle product deletion
const DeleteHandler = async () => {
try {
await deleteProduct(id)
alert("Product deleted successfully!")
const user = JSON.parse(localStorage.getItem("user"));
const role = user?.role;

if (role === "seller") {
  navigate("/seller/products/get");
} else if (role === "admin") {
  navigate("/admin/products/get");
} else {
  navigate("/product/get");
}
      
} catch (error) {
console.error("Error deleting product:", error)
}
}

return ( <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100"> <h2 className="text-xl font-bold mb-6 text-gray-800">
Are you sure you want to delete this product? </h2>

```
  {/* Product Preview Table */}
  <div className="overflow-x-auto">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Image</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {product ? (
          <TableRow key={product._id}>
            <TableCell>{product.title}</TableCell>
            <TableCell>${product.price}</TableCell>
            <TableCell>
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="h-12 w-12 object-cover rounded border"
                />
              ) : (
                <span className="text-gray-400">No Image</span>
              )}
            </TableCell>
            <TableCell>
              <span
                className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  product.status === "active"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {product.status}
              </span>
            </TableCell>
          </TableRow>
        ) : (
          <TableRow>
            <TableCell colSpan={4} className="text-center py-6 text-gray-500">
              Loading product details...
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  </div>

  {/* Action Buttons */}
  <div className="mt-6 flex gap-3">
    <Button
      variant="destructive"
      onClick={DeleteHandler}
      disabled={!product}
      className="px-4 py-2"
    >
      Delete
    </Button>
    <Button
      variant="outline"
      onClick={() => navigate("/admin/product")}
      className="px-4 py-2"
    >
      Cancel
    </Button>
  </div>
</div>
)
}

export default DeleteProductPage;

