import { motion } from "framer-motion";

const SellerStatsCard = ({ stat, index }) => (
  <motion.div
    key={stat.title}
    className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
  >
    <div className="flex items-center justify-between">
      <div className="flex-1 min-w-0">
        <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">{stat.title}</p>
        <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1 sm:mt-2 truncate">{stat.value}</p>
        <p
          className={`text-xs sm:text-sm font-medium mt-1 ${
            stat.trend === "up" ? "text-green-600" : "text-red-600"
          }`}
        >
          {stat.change} from last month
        </p>
      </div>
      <div
        className={`p-2 sm:p-3 rounded-xl flex-shrink-0 ml-2 sm:ml-0 ${
          stat.color === "green"
            ? "bg-green-100"
            : stat.color === "blue"
            ? "bg-blue-100"
            : stat.color === "purple"
            ? "bg-purple-100"
            : "bg-yellow-100"
        }`}
      >
        <stat.icon
          className={`h-5 w-5 sm:h-6 sm:w-6 ${
            stat.color === "green"
              ? "text-green-600"
              : stat.color === "blue"
              ? "text-blue-600"
              : stat.color === "purple"
              ? "text-purple-600"
              : "text-yellow-600"
          }`}
        />
      </div>
    </div>
  </motion.div>
);

export default SellerStatsCard;
