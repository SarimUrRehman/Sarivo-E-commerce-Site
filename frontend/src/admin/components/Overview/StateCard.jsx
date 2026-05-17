import { motion } from "framer-motion";

const StatsCard = ({ stat, index }) => (
  <motion.div
    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600">{stat.title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
        <p
          className={`text-sm font-medium mt-1 ${
            stat.trend === "up" ? "text-green-600" : "text-red-600"
          }`}
        >
          {stat.change} from last month
        </p>
      </div>
      <div className="p-3 rounded-xl bg-gray-100">
        <stat.icon className="h-6 w-6 text-gray-600" />
      </div>
    </div>
  </motion.div>
);

export default StatsCard;
