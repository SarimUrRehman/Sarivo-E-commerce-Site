import { useState } from "react";
import DashboardHeader from "../components/Layouts/DashboardHeader";
import DashboardTabs from "../components/Layouts/DashboardTabs";
import StatsCard from "../components/Overview/StateCard";
import RecentOrders from "../components/Overview/recentOrder";
import UsersTable from "../../pages/UserManagement/userTable";
import ProductsTable from "../../pages/productManagement/productTable";
import OrdersList from "@/pages/OrderManagement/orderTable";
import SalesChart from "../components/Analytics/salesChart";
import TopProducts from "../components/Analytics/TopProducts";
import RevenueByCategory from "../components/Analytics/TotalRevenue";
import GetBrandTable from "@/pages/brandManagement/getBrand";
import { AddBrandForm } from "@/pages/brandManagement/addBrand";
import GetCategoryTable from "@/pages/categoryManagement/getCategory";
import HomePageList from "@/pages/HomePageManagement/HomePageList";
import PromotionsList from "@/pages/PromotionManagement/PromotionsList";
import TransactionList from "@/pages/TransactionManagement/TransactionList";
import StoreList from "@/pages/Store/StoreList";


const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [showAddForm, setShowAddForm] = useState(false);

  const stats = [/* ... */];
  const users = [/* ... */];
  const products = [/* ... */];
  const recentOrders = [/* ... */];

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-6 lg:py-8">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <DashboardHeader />
        </div>

        {/* Tabs — horizontally scrollable on small screens */}
        <div className="mb-4 sm:mb-6 lg:mb-8 overflow-x-auto scrollbar-hide -mx-3 px-3 sm:mx-0 sm:px-0">
          <div className="min-w-max sm:min-w-0">
            <DashboardTabs activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </div>

        {/* Tab Content */}
        <div className="w-full min-w-0">

          {activeTab === "overview" && (
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
              {/* Sales Chart — full width */}
              <div className="w-full overflow-hidden">
                <SalesChart />
              </div>

              {/* Two-column grid: stacks on mobile */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
                <div className="w-full overflow-hidden">
                  <TopProducts products={products} />
                </div>
                <div className="w-full overflow-hidden">
                  <RevenueByCategory />
                </div>
              </div>
            </div>
          )}

          {activeTab === "users" && (
            <div className="w-full overflow-x-auto">
              <UsersTable users={users} />
            </div>
          )}

          {activeTab === "products" && (
            <div className="w-full overflow-x-auto">
              <ProductsTable products={products} />
            </div>
          )}

          {activeTab === "orders" && (
            <div className="w-full overflow-x-auto">
              <OrdersList orders={recentOrders} />
            </div>
          )}

          {activeTab === "homepage" && (
            <div className="w-full overflow-x-auto">
              <HomePageList />
            </div>
          )}

          {activeTab === "promotion" && (
            <div className="w-full overflow-x-auto">
              <PromotionsList />
            </div>
          )}

          {activeTab === "transaction" && (
            <div className="w-full overflow-x-auto">
              <TransactionList />
            </div>
          )}

          {activeTab === "stores" && (
            <div className="w-full overflow-x-auto">
              <StoreList />
            </div>
          )}

          {activeTab === "brands" && (
            <div className="w-full overflow-x-auto">
              {showAddForm ? (
                <AddBrandForm />
              ) : (
                <GetBrandTable onAddClick={() => setShowAddForm(true)} />
              )}
            </div>
          )}

          {activeTab === "category" && (
            <div className="w-full overflow-x-auto">
              <GetCategoryTable />
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;