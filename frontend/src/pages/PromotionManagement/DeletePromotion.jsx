"use client";
import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useParams, useNavigate } from "react-router-dom";
import { deletePromotion, getPromotionById } from "@/api/promotionApi";

const DeletePromotion = () => {
  const [promotion, setPromotion] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch promotion details by ID
  useEffect(() => {
    const fetchPromotion = async () => {
      try {
        const res = await getPromotionById(id);
        console.log("Fetched promotion:", res.promotion || res);
        setPromotion(res.promotion || res);
      } catch (error) {
        console.error("Error fetching promotion:", error);
      }
    };
    if (id) fetchPromotion();
  }, [id]);

  // Handle promotion deletion
  const handleDelete = async () => {
    try {
      await deletePromotion(id);
      alert("Promotion deleted successfully!");
      navigate("/admin/promotions/");
    } catch (error) {
      console.error("Error deleting promotion:", error);
      alert("Failed to delete promotion. Please try again.");
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-6 text-gray-800">
        Are you sure you want to delete this promotion?
      </h2>

      {/* Promotion Preview Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {promotion ? (
              <TableRow key={promotion._id}>
                <TableCell>{promotion.title}</TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      promotion.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {promotion.status}
                  </span>
                </TableCell>
              </TableRow>
            ) : (
              <TableRow>
                <TableCell
                  colSpan={2}
                  className="text-center py-6 text-gray-500"
                >
                  Loading promotion details...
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
          onClick={handleDelete}
          disabled={!promotion}
          className="px-4 py-2"
        >
          Delete
        </Button>
        <Button
          variant="outline"
          onClick={() => navigate("/admin/promotions/")}
          className="px-4 py-2"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default DeletePromotion;
