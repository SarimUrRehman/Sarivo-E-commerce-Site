import React, { useEffect, useState } from "react";
import { ArrowUpDown, CheckCircle, XCircle, Eye } from "lucide-react";
import { getStore , updateStoreStatus , getAllStores } from "@/api/storeApi";

const StoreList = () => {
  const [stores, setStores] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("desc");

  const fetchStores = async () => {
    try {
      const res = await getAllStores(statusFilter, sortOrder);
      console.log(res.stores);
      setStores(res.stores || []);
    } catch (error) {
      console.error("Error fetching stores:", error);
      setStores([]);
    }
  };

  useEffect(() => {
    fetchStores();
  }, [statusFilter, sortOrder]);

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateStoreStatus(id, status);
      fetchStores();
    } catch (error) {
      console.error("Error updating store:", error);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      {/* Header */}
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Store Approval Management</h3>

        <div className="flex items-center gap-3">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>

          {/* Sort */}
          <button
            onClick={() =>
              setSortOrder(sortOrder === "asc" ? "desc" : "asc")
            }
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-1"
          >
            <ArrowUpDown className="h-4 w-4 text-gray-600" />
            {sortOrder === "asc" ? "Asc" : "Desc"}
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Store Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Seller
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Created At
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {stores.length > 0 ? (
              stores.map((store) => (
                <tr key={store._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">
                    {store.storeName}
                  </td>
                  <td className="px-6 py-4">
                    {store.sellerId?.email}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 inline-flex text-xs font-semibold rounded-full ${
                        store.status === "approved"
                          ? "bg-green-100 text-green-800"
                          : store.status === "pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {store.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {new Date(store.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right flex gap-3 justify-end">
                    {store.status === "pending" && (
                      <>
                        <CheckCircle
                          onClick={() =>
                            handleStatusUpdate(store._id, "approved")
                          }
                          className="h-5 w-5 text-green-600 cursor-pointer"
                        />
                        <XCircle
                          onClick={() =>
                            handleStatusUpdate(store._id, "rejected")
                          }
                          className="h-5 w-5 text-red-600 cursor-pointer"
                        />
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-4 text-center text-gray-500"
                >
                  No stores found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StoreList;
