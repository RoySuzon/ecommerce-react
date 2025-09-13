
const ProductSelector = ({ products, onProductChange }) => {
  return (
    <div className="mb-8 p-4 bg-white rounded-xl shadow-lg flex items-center space-x-4">
      <label htmlFor="product-select" className="font-semibold text-gray-800">
        Select a Product:
      </label>
      <select
        id="product-select"
        onChange={(e) => onProductChange(e.target.value)}
        className="p-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {products.map((product) => (
          <option key={product.id} value={product.id}>
            {product.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ProductSelector;