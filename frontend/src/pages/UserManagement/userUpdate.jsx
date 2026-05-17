"use client";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { updateUserRole, updateAccountStatus ,GetUserById } from "@/api/userApi";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function UpdateUserPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  // ✅ Fetch user by ID
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await GetUserById(id);
        const u = res.user || res;
        setUser(u);
        setSelectedRole(u.role);
        setSelectedStatus(u.accountStatus);
      } catch (err) {
        console.error("Error fetching user:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  // ✅ Update role
  const handleRoleUpdate = async () => {
    try {
      await updateUserRole(id, selectedRole);
      alert("✅ User role updated successfully!");
      navigate("/admin/user");
    } catch (err) {
      console.error("Error updating role:", err);
      alert("Error updating role");
    }
  };

  // ✅ Update account status
  const handleStatusUpdate = async () => {
    try {
      await updateAccountStatus(id, selectedStatus);
      alert("✅ Account status updated successfully!");
      navigate("/admin/user");
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Error updating account status");
    }
  };

  if (loading) return <div className="p-6 text-gray-600">Loading user...</div>;

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 max-w-lg mx-auto mt-8">
      <h2 className="text-xl font-semibold mb-6">Update User</h2>

      <div className="space-y-4">
        {/* Username & Email (read-only) */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Username</label>
          <input
            value={user?.username || ""}
            disabled
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            value={user?.email || ""}
            disabled
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>

        {/* Role */}
        <div>
          <label className="block text-sm font-medium text-gray-700">User Role</label>
          <Select value={selectedRole} onValueChange={setSelectedRole}>
            <SelectTrigger className="mt-1 w-full border-gray-300">
              <SelectValue placeholder="Select role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="buyer">buyer</SelectItem>
              <SelectItem value="seller">Seller</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Account Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Account Status</label>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="mt-1 w-full border-gray-300">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
              <SelectItem value="banned">Banned</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/admin/user")}
          >
            Cancel
          </Button>

          <Button
            onClick={handleRoleUpdate}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Update Role
          </Button>

          <Button
            onClick={handleStatusUpdate}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            Update Status
          </Button>
        </div>
      </div>
    </div>
  );
}

export default UpdateUserPage;
