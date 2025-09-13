
const LoadingSpinner = () => {
  return (
    <div className="text-center py-10">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
      <p className="mt-4 text-gray-600">Loading product details...</p>
    </div>
  );
};

export default LoadingSpinner;