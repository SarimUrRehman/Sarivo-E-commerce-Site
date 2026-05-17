import { motion } from "framer-motion";

const DashboardHeader = () => (
  <motion.div
    className="mb-8"
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
  >
    <h1 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-gray-900">
      Admin Dashboard
    </h1>
    <p className="text-gray-600 mt-2 text-sm sm:text-base">Manage your e-commerce platform</p>
  </motion.div>
);

export default DashboardHeader;
