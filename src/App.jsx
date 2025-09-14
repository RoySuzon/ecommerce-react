import { useEffect, useState } from 'react';
import LoadingSpinner from './components/LoadingSpinner';
import ProductDetails from './components/ProductDetails';
import ProductSelector from './components/ProductSelector';

const API_URL = 'http://localhost:3000/product';

function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProducts(data);
        if (data.length > 0) {
          setSelectedProduct(data[0]);
        }
      } catch (e) {
        setError('Failed to load product data. Please try again later.');
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleProductChange = (productId) => {
    const product = products.find(p => p.id.toString() === productId.toString());
    setSelectedProduct(product);
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <div className="container mx-auto px-4 py-8">
        {isLoading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="text-center py-10">
            <p className="text-red-500 font-semibold">{error}</p>
          </div>
        ) : (
          <>
            <ProductSelector products={products} onProductChange={handleProductChange} />
            {selectedProduct && <ProductDetails product={selectedProduct} />}
          </>
        )}
      </div>
    </div>
  );
}

export default App;