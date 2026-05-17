import React, { useEffect, useState } from "react";
import { Edit, Trash2 ,ArrowUpDown } from "lucide-react";
import { GetStatusColor } from "../../admin/utils/statusColor";
import { GetAllUser } from "@/api/userApi";
import { useNavigate } from "react-router-dom";

const UsersTable = () => {
  const navigate = useNavigate();

  const [userData, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [role, setRole] = useState("");
  const [accountStatus, setAccountStatus] = useState("");
  const [isVerifiedSeller, setIsVerifiedSeller] = useState("");

  // 🔁 Fetch data when any filter changes
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await GetAllUser(role, accountStatus, isVerifiedSeller, search, sort);
        console.log("Fetched Users:", res);
        // Adjust based on API response structure
        setData(res.users || res.data || []);
      } catch (err) {
        console.error("Error fetching users:", err);
        setData([]); // ensure table doesn't break
      }
    };

    fetchData();
  }, [role, accountStatus, isVerifiedSeller, search, sort]);
  
  const RemoveHandler = (id) => {
    navigate(`/admin/user/delete/${id}`);
  };

  const EditHandler = (id) => {
    navigate(`/admin/user/update/${id}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      <div className="p-4 sm:p-6 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-lg font-semibold">User Management</h3>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Role dropdown */}
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm w-full sm:w-auto"
            >
              <option value="">All Roles</option>
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
              <option value="admin">Admin</option>
            </select>

            {/* Account status dropdown */}
            <select
              value={accountStatus}
              onChange={(e) => setAccountStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm w-full sm:w-auto"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
              <option value="banned">Banned</option>
            </select>

            {/* Verified seller dropdown */}
            <select
              value={isVerifiedSeller}
              onChange={(e) => setIsVerifiedSeller(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm w-full sm:w-auto"
            >
              <option value="">All</option>
              <option value="true">Verified Seller</option>
              <option value="false">Unverified</option>
            </select>

            {/* Sort Button */}
            <button
              onClick={() => setSort(sort === "asc" ? "desc" : "asc")}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-1 justify-center w-full sm:w-auto"
            >
              <ArrowUpDown className="h-4 w-4 text-gray-600" />
              <span className="text-sm">{sort === "asc" ? "Asc" : "Desc"}</span>
            </button>

            {/* Search input */}
            <div className="relative w-full sm:w-auto">
              <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent w-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Verified Seller</th>
              <th className="px-4 sm:px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {userData.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  No users found
                </td>
              </tr>
            ) : (
              userData.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50">
                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900 truncate max-w-[120px] sm:max-w-none">{user.username}</div>
                      <div className="text-sm text-gray-500 truncate max-w-[120px] sm:max-w-none">{user.email}</div>
                    </div>
                  </td>

                  <td className="px-4 sm:px-6 py-4 text-sm text-gray-900">{user.role}</td>

                  <td className="px-4 sm:px-6 py-4">
                    <span
                      className={`px-2 py-1 inline-flex text-xs font-semibold rounded-full ${GetStatusColor(
                        user.accountStatus
                      )}`}
                    >
                      {user.accountStatus}
                    </span>
                  </td>

                  <td className="px-4 sm:px-6 py-4 text-center">
                    {user.isVerifiedSeller ? (
                      <span className="text-green-600 font-medium text-sm">Yes</span>
                    ) : (
                      <span className="text-gray-500 text-sm">No</span>
                    )}
                  </td>

                  <td className="px-4 sm:px-6 py-4 text-right flex gap-2 justify-end">
                    <Edit
                      onClick={() => EditHandler(user._id)}
                      className="h-4 w-4 text-gray-600 cursor-pointer flex-shrink-0"
                    />
                    <Trash2
                      onClick={() => RemoveHandler(user._id)}
                      className="h-4 w-4 text-red-600 cursor-pointer flex-shrink-0"
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersTable;
