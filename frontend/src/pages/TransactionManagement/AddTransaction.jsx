"use client";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { createTransaction } from "@/api/transactionApi";
import { GetAllUser } from "@/api/userApi";
import { viewProduct } from "@/api/productApi";

const AddTransaction = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [status, setStatus] = useState("pending");
  const [note, setNote] = useState("");

  // Fetch users and products for dropdowns
  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersRes = await GetAllUser();
        const productsRes = await viewProduct();
        setUsers(usersRes.users || []);
        setProducts(productsRes.products || []);
      } catch (error) {
        console.error("Error loading users/products:", error);
      }
    };
    fetchData();
  }, []);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedUser || !selectedProduct || !amount) {
      alert("Please fill all required fields!");
      return;
    }

    try {
      const res = await createTransaction({
        userId: selectedUser,
        productId: selectedProduct,
        amount,
        paymentMethod,
        status,
        note,
      });

      console.log("Transaction created:", res);
      alert("Transaction created successfully!");
      navigate("/admin/transactions");
    } catch (error) {
      console.error("Error creating transaction:", error);
      alert("Failed to create transaction. Try again!");
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Add New Transaction
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* User Selection */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Select User <span className="text-red-500">*</span>
          </label>
          <select
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
            className="w-full p-2 border rounded-md"
          >
            <option value="">-- Select User --</option>
            {users.map((user) => (
              <option key={user._id} value={user._id}>
                {user.name || user.email}
              </option>
            ))}
          </select>
        </div>

        {/* Product Selection */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Select Product <span className="text-red-500">*</span>
          </label>
          <select
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
            className="w-full p-2 border rounded-md"
          >
            <option value="">-- Select Product --</option>
            {products.map((prod) => (
              <option key={prod._id} value={prod._id}>
                {prod.title}
              </option>
            ))}
          </select>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Amount (PKR) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full p-2 border rounded-md"
          />
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Payment Method
          </label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full p-2 border rounded-md"
          >
            <option value="cash">Cash</option>
            <option value="credit_card">Credit Card</option>
            <option value="bank_transfer">Bank Transfer</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Transaction Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full p-2 border rounded-md"
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        {/* Note */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">
            Note (optional)
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Enter any remarks..."
            className="w-full p-2 border rounded-md"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-6">
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2">
            Add Transaction
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/admin/transactions")}
            className="px-6 py-2"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddTransaction;
