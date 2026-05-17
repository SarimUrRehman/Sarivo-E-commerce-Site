import { motion } from "framer-motion";

const SellerHeader = () => (
  <motion.div
    className="mb-8"
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
  >
    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Seller Dashboard</h1>
    <p className="text-gray-600 mt-2 text-sm sm:text-base">Manage your products, orders, and sales performance</p>
  </motion.div>
);

export default SellerHeader;
