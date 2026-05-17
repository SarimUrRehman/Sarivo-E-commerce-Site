const SellerRecentActivity = ({ activities }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
    <h4 className="font-semibold mb-4">Recent Activity</h4>
    <ul className="space-y-3">
      {activities.map((act, i) => (
        <li key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <span>{act.message}</span>
          <span className="text-xs text-gray-500">{act.time}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default SellerRecentActivity;
