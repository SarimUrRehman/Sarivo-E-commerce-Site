import React, { useEffect, useState } from "react";
import { Plus , Edit, Trash2, ArrowUpDown, Eye } from "lucide-react";
import { getAllTransaction, deleteTransaction } from "@/api/transactionApi";
import { useNavigate } from "react-router-dom";

const TransactionList = () => {
  const [transactions, setTransactions] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [status, setStatus] = useState("");
  const [sortOrder, setSortOrder] = useState("desc");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // Fetch all transactions
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await getAllTransaction(status, paymentMethod, "", "", sortOrder);
        const filtered = searchTerm
          ? res.Transaction.filter((t) =>
              t.orderId?.toLowerCase().includes(searchTerm.toLowerCase())
            )
          : res.Transaction;
        setTransactions(filtered || []);
      } catch (error) {
        console.error("Error fetching transactions:", error);
        setTransactions([]);
      }
    };
    fetchTransactions();
  }, [status, paymentMethod, sortOrder, searchTerm]);

  const handleEdit = (id) => {
    navigate(`/admin/transactions/update/${id}`);
  };

  const handleDelete = (id)=>{
    navigate(`/admin/transactions/delete/${id}`);
  }
  

 

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-lg font-semibold">Transaction Management</h3>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            {/* Status Filter */}
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded text-xs w-full sm:w-auto"
            >
              <option value="">All Status</option>
              <option value="success">Success</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>

            {/* Payment Method Filter */}
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded text-xs w-full sm:w-auto"
            >
              <option value="">All Methods</option>
              <option value="Stripe">Stripe</option>
              <option value="PayPal">PayPal</option>
              <option value="EasyPaisa">EasyPaisa</option>
            </select>

            {/* Search */}
            <input
              type="text"
              placeholder="Search by Order ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-2 py-1.5 border border-gray-300 rounded text-xs w-full sm:w-auto"
            />

            {/* Sort */}
            <button
              onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              className="p-1.5 border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-1 w-full sm:w-auto"
            >
              <ArrowUpDown className="h-3 w-3 text-gray-600" />
              <span className="text-xs">{sortOrder === "asc" ? "Asc" : "Desc"}</span>
            </button>

            {/* Add Transaction */}
            <button
              onClick={() => navigate("/admin/transactions/add")}
              className="bg-black text-white px-3 py-1.5 rounded flex items-center gap-1 text-xs hover:bg-gray-800 transition-all w-full sm:w-auto"
            >
              <Plus className="h-3 w-3" />
              Add Transaction
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Order ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Payment Method
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Commission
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
            {transactions.length > 0 ? (
              transactions.map((t) => (
                <tr key={t._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{t.orderId}</td>
                  <td className="px-6 py-4">${t.amount}</td>
                  <td className="px-6 py-4 capitalize">{t.paymentMethod}</td>
                  <td className="px-6 py-4">${t.commissionAmount}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 inline-flex text-xs font-semibold rounded-full ${
                        t.status === "success"
                          ? "bg-green-100 text-green-800"
                          : t.status === "pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {new Date(t.createdAt).toLocaleDateString()} {" "}
                    {new Date(t.createdAt).toLocaleTimeString()}
                  </td>
                  <td className="px-6 py-4 text-right flex gap-2 justify-end">
                    <Edit
                      onClick={() => handleEdit(t._id)}
                      className="h-4 w-4 text-gray-600 cursor-pointer"
                    />
                    <Trash2
                      onClick={() => handleDelete(t._id)}
                      className="h-4 w-4 text-red-600 cursor-pointer"
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="px-6 py-4 text-center text-gray-500"
                >
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;
