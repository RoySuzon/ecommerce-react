import { useState } from "react";

const ProductImageGallery = ({ selectedVariant, product }) => {
    const images = selectedVariant?.images?.length
        ? selectedVariant.images
        : ["https://placehold.co/400"];
    const [currentIndex, setCurrentIndex] = useState(0);

    const hasMultipleImages = images.length > 1;

    const prevImage = () => {
        if (!hasMultipleImages) return;
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const nextImage = () => {
        if (!hasMultipleImages) return;
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="flex flex-col items-center space-y-4">
            <div className="relative w-full max-w-sm">
                <img
                    id="main-product-image"
                    src={images[currentIndex]}
                    alt={product?.name}
                    className="w-full h-auto rounded-2xl shadow-md transition-transform duration-300 transform hover:scale-105"
                />

                {/* Navigation Buttons */}
                {hasMultipleImages && (
                    <>
                        <button
                            onClick={prevImage}
                            className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-white/80 rounded-full p-2 shadow hover:bg-white"
                        >
                            &#8592;
                        </button>
                        <button
                            onClick={nextImage}
                            className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white/80 rounded-full p-2 shadow hover:bg-white"
                        >
                            &#8594;
                        </button>
                    </>
                )}
            </div>

            {/* Thumbnail Navigation */}
            {hasMultipleImages && (
                <div className="flex space-x-2 overflow-x-auto mt-2">
                    {images.map((img, idx) => (
                        <img
                            key={idx}
                            src={img}
                            alt={`${product?.name}-${idx}`}
                            className={`w-16 h-16 object-cover rounded-lg cursor-pointer border-2 ${idx === currentIndex ? "border-blue-500" : "border-transparent"
                                }`}
                            onClick={() => setCurrentIndex(idx)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductImageGallery;
