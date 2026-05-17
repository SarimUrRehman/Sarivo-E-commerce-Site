const SellerTopProducts = ({ products }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
    <h4 className="font-semibold mb-4">Top Products</h4>
    <div className="space-y-3">
      {products.slice(0, 3).map((product, index) => (
        <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-300 rounded-lg flex items-center justify-center">
              <span className="text-sm font-bold">#{index + 1}</span>
            </div>
            <div>
              <div className="font-medium text-sm">{product.name}</div>
              <div className="text-xs text-gray-600">{product.category}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="font-semibold">${product.price}</div>
            <div className="text-xs text-gray-600">{product.sales} sold</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default SellerTopProducts;
