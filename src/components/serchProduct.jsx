import { useEffect, useRef, useState } from "react";

const ProductSearchSelector = ({ products = [], onProductChange }) => {
  const [query, setQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const containerRef = useRef(null);

  // Filter products based on search query
  useEffect(() => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      setFilteredProducts([]);
      return;
    }

    const lowerQuery = trimmedQuery.toLowerCase();
    setFilteredProducts(
      products.filter(
        (p) =>
          p.name?.toLowerCase().includes(lowerQuery) ||
          p.category?.toLowerCase().includes(lowerQuery)
      )
    );
  }, [query, products]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setFilteredProducts([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (product) => {
    setQuery(product.name);
    setFilteredProducts([]);
    onProductChange?.(product);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
        className="w-full p-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {query.trim() && filteredProducts.length > 0 && (
        <ul className="absolute top-full left-0 right-0 max-h-60 overflow-y-auto bg-white border border-gray-300 border-t-0 rounded-b-lg z-50">
          {filteredProducts.map((product) => (
            <li
              key={product.id || product.name}
              onClick={() => handleSelect(product)}
              className="p-2 cursor-pointer hover:bg-blue-100 flex justify-between"
            >
              <span>{product.name}</span>
              <span className="italic text-gray-500">{product.category}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductSearchSelector;
