const DashboardTabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "users", label: "Users" },
    { id: "products", label: "Products" },
    { id: "brands", label: "Brands" },
    { id: "category", label: "Category" },
    { id: "orders", label: "Orders" },
    { id: "homepage", label: "HomePage" },
    { id: "promotion", label: "Promotions" },
    { id: "transaction", label: "Transactions" },
    { id: "stores", label: "Stores" },
    
  ];

  return (
    <div className="mb-8 border-b border-gray-200">
      <nav className="-mb-px flex space-x-4 sm:space-x-8 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`py-2 px-3 sm:px-1 border-b-2 font-medium text-xs sm:text-sm transition-colors whitespace-nowrap flex-shrink-0 ${
              activeTab === tab.id
                ? "border-black text-black"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default DashboardTabs;
