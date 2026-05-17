"use client";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { deleteUserAccount } from "@/api/userApi";
import { AlertTriangle, Loader2 } from "lucide-react";

const DeleteUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this user account?")) return;
    try {
      setLoading(true);
      await deleteUserAccount(id);
      setDeleted(true);
      setTimeout(() => navigate("/admin/user"), 1500);
    } catch (err) {
      console.error("Delete error:", err);
      setError("Failed to delete user. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-md rounded-2xl p-8 w-full max-w-md text-center border border-gray-100">
        {!deleted ? (
          <>
            <div className="flex justify-center mb-4">
              <AlertTriangle className="text-red-500 h-12 w-12" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Delete User Account</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to permanently delete this user account? This action cannot be undone.
            </p>

            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

            <div className="flex justify-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
                disabled={loading}
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition flex items-center justify-center gap-2"
                disabled={loading}
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Delete"}
              </button>
            </div>
          </>
        ) : (
          <div className="py-10">
            <h2 className="text-xl font-semibold text-green-600 mb-2">User Deleted</h2>
            <p className="text-gray-600">Redirecting to user list...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeleteUser;
