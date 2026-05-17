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
import { deleteTransaction, getTransactionById } from "@/api/transactionApi";

const DeleteTransaction = () => {
  const [transaction, setTransaction] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  // ✅ Fetch transaction details by ID
  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const res = await getTransactionById(id);
        console.log("Transaction fetched:", res.Transaction);
        setTransaction(res.Transaction || res);
      } catch (error) {
        console.error("Error fetching transaction:", error);
      }
    };
    if (id) fetchTransaction();
  }, [id]);

  // ✅ Handle deletion
  const handleDelete = async () => {
    try {
      await deleteTransaction(id);
      alert("Transaction deleted successfully!");
      navigate("/admin/transactions/");
    } catch (error) {
      console.error("Error deleting transaction:", error);
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold mb-6 text-gray-800">
        Are you sure you want to delete this transaction?
      </h2>

      {/* ✅ Transaction Preview Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transaction ? (
              <TableRow key={transaction._id}>
                <TableCell>{transaction._id}</TableCell>
                <TableCell>{transaction.user?.username || "N/A"}</TableCell>
                <TableCell>${transaction.amount}</TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      transaction.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : transaction.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {transaction.status}
                  </span>
                </TableCell>
              </TableRow>
            ) : (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-center py-6 text-gray-500"
                >
                  Loading transaction details...
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* ✅ Action Buttons */}
      <div className="mt-6 flex gap-3">
        <Button
          variant="destructive"
          onClick={handleDelete}
          disabled={!transaction}
          className="px-4 py-2"
        >
          Delete
        </Button>
        <Button
          variant="outline"
          onClick={() => navigate("/admin/transactions/")}
          className="px-4 py-2"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default DeleteTransaction;
