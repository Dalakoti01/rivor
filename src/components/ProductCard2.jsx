'use client';

import { useState } from 'react';
import { ShoppingBagIcon, StarIcon } from 'lucide-react';

export const ProductCard = ({
  id,
  name,
  price,
  originalPrice,
  image,
  badge,
  viewerCount,
  stock,
  isNew,
  rating,
  onProductClick
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : null;

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);

  const formattedOriginalPrice = originalPrice
    ? new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(originalPrice)
    : null;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    // Redux dispatch logic can be added here later
  };

  const handleProductClick = () => {
    if (onProductClick) onProductClick(id);
  };

  return (
    <div
      className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleProductClick}
    >
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#FAF5F0]">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div
          className={`absolute inset-0 bg-black bg-opacity-20 flex items-end justify-center transition-opacity duration-300 ${isHovered ? 'opacity-30' : 'opacity-0'}`}
        >
          <button
            className="bg-[#1A365D] text-white w-full py-3 font-medium hover:bg-[#D69E2E] transition-colors"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>

        <div className="absolute top-2 left-2 flex flex-col gap-2">
          {badge && (
            <span className="bg-[#D69E2E] text-white text-xs font-semibold px-2 py-1 rounded">
              {badge}
            </span>
          )}
          {isNew && (
            <span className="bg-[#1A365D] text-white text-xs font-semibold px-2 py-1 rounded">
              NEW
            </span>
          )}
          {discount && (
            <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
              {discount}% OFF
            </span>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-[#1A365D] font-medium">{name}</h3>

        <div className="flex items-center mt-1">
          <div className="flex text-[#D69E2E]">
            {[...Array(5)].map((_, i) => (
              <StarIcon
                key={i}
                size={12}
                fill={i < Math.floor(rating) ? '#D69E2E' : 'none'}
                stroke={i < Math.floor(rating) ? '#D69E2E' : '#D69E2E'}
              />
            ))}
          </div>
          <span className="ml-1 text-xs text-gray-500">{rating}</span>
        </div>

        <div className="flex items-center mt-1">
          <span className="font-semibold text-[#1A365D]">{formattedPrice}</span>
          {formattedOriginalPrice && (
            <span className="ml-2 text-gray-500 line-through text-sm">
              {formattedOriginalPrice}
            </span>
          )}
        </div>

        <div className="mt-2 space-y-1">
          {viewerCount && (
            <p className="text-xs text-gray-600">
              <span className="text-[#D69E2E] font-semibold">{viewerCount} people</span>{' '}
              viewing this now
            </p>
          )}
          {stock && stock < 10 && (
            <p className="text-xs text-red-600 font-semibold">
              Only {stock} left in stock
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
