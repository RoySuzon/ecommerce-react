import { useEffect, useState } from 'react';
import ProductTabs from './ProductTabs';

const ProductDetails = ({ product }) => {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [selectedColor, setSelectedColor] = useState(product.variants[0].color);
  const [selectedStorage, setSelectedStorage] = useState(product.variants[0].storage);
  const [quantity, setQuantity] = useState(1);

  // Effect to reset state when the product prop changes
  useEffect(() => {
    const firstVariant = product.variants[0];
    setSelectedVariant(firstVariant);
    setSelectedColor(firstVariant.color);
    setSelectedStorage(firstVariant.storage);
    setQuantity(1);
  }, [product]);

  const uniqueColors = [...new Set(product.variants.map(v => v.color))];
  const uniqueStorages = [...new Set(product.variants.map(v => v.storage))];

  const handleVariantChange = (color, storage) => {
    let newColor = color ?? selectedColor;
    let newStorage = storage ?? selectedStorage;

    let foundVariant = product.variants.find(
      v => v.color === newColor && v.storage === newStorage
    );

    // Fallback logic if the combination doesn't exist
    if (!foundVariant) {
      foundVariant = product.variants.find(v => v.color === newColor) || product.variants.find(v => v.storage === newStorage);
    }

    if (foundVariant) {
      setSelectedVariant(foundVariant);
      setSelectedColor(foundVariant.color);
      setSelectedStorage(foundVariant.storage);
    }
  };

  const discountPercent = (
    ((selectedVariant.regularPrice - selectedVariant.salePrice) / selectedVariant.regularPrice) * 100
  ).toFixed(0);

  return (
    <>
      {/* Breadcrumbs */}
      <nav className="mb-6 text-sm text-gray-500">
        <a href="#" className="hover:underline">Home</a> &gt;
        <a href="#" className="hover:underline">Mobile Phone</a> &gt;
        <span className="text-gray-700">{product.brand.name}</span>
      </nav>

      <div className="bg-white p-6 rounded-3xl shadow-lg mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div className="flex flex-col items-center">
             <img id="main-product-image" src={selectedVariant.images[0] || 'https://placehold.co/400'} alt={product.name}
                className="w-full h-auto max-w-sm rounded-2xl shadow-md transition-transform duration-300 transform hover:scale-105" />
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            <p className="text-xl text-gray-700 mt-2">
              ৳{selectedVariant.salePrice.toLocaleString()}
              <span className="text-sm text-gray-400 line-through ml-2">
                ৳{selectedVariant.regularPrice.toLocaleString()}
              </span>
              <span className="text-sm text-red-500 font-medium ml-2">{discountPercent}% OFF</span>
            </p>

            <div className="my-4 space-y-1">
               <p className="text-gray-600 text-sm">
                  <span className="font-semibold text-gray-800">Availability: </span>
                  <span className="text-green-600 font-medium">{product.availability.status}</span>
               </p>
               <p className="text-gray-600 text-sm">
                  <span className="font-semibold text-gray-800">Code: </span>
                  {product.productCode}
               </p>
            </div>

            {/* Color Selection */}
            <div className="mb-4">
              <p className="font-semibold text-gray-800 mb-2">Color:</p>
              <div className="flex flex-wrap gap-2">
                {uniqueColors.map(color => (
                  <button key={color} onClick={() => handleVariantChange(color, null)}
                    className={`border-2 px-4 py-2 rounded-full text-sm transition-colors duration-200 ${selectedColor === color ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-300'}`}>
                    {color}
                  </button>
                ))}
              </div>
            </div>

             {/* Storage Selection */}
            <div className="mb-6">
              <p className="font-semibold text-gray-800 mb-2">Storage:</p>
              <div className="flex flex-wrap gap-2">
                {uniqueStorages.map(storage => (
                  <button key={storage} onClick={() => handleVariantChange(null, storage)}
                    className={`border-2 px-4 py-2 rounded-full text-sm transition-colors duration-200 ${selectedStorage === storage ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-300'}`}>
                    {storage}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
                <button
                    className="w-full sm:w-auto flex-1 bg-orange-500 text-white font-semibold py-3 px-6 rounded-full text-lg hover:bg-orange-600 transition-colors duration-200 shadow-md">
                    Shop Now
                </button>
                <button
                    className="w-full sm:w-auto flex-1 bg-blue-500 text-white font-semibold py-3 px-6 rounded-full text-lg hover:bg-blue-600 transition-colors duration-200 shadow-md">
                    Add To Cart
                </button>
            </div>
          </div>
        </div>
      </div>
      <ProductTabs specifications={product.specifications} description={product.description} />
    </>
  );
};

export default ProductDetails;