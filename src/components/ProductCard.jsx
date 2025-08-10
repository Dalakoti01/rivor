"use client";

import { useState } from "react";
import { ShoppingBagIcon, StarIcon, EyeIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setSingleCloth } from "@/redux/clothSlice";
import { addToCart } from "@/redux/cartSlice";
import toast from "react-hot-toast";

export const ProductCard = ({
  _id,
  name,
  discountedPrice,
  originalPrice,
  coverImage,
  viewerCount,
  stock,
  rating,
  onProductClick,
  sizesAvailable,
  onQuickView,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();

  const discount = originalPrice
    ? Math.round(((originalPrice - discountedPrice) / originalPrice) * 100)
    : null;

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(discountedPrice);

  const formattedOriginalPrice = originalPrice
    ? new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(originalPrice)
    : null;

  const handleAddToCart = (e) => {
    e.stopPropagation();

    dispatch(
      addToCart({
        id: _id,
        name,
        discountedPrice,
        originalPrice,
        coverImage,
        viewerCount,
        stock,
        rating,
        sizesAvailable,
      })
    );
    toast.success("Item Added To Cart Successfully");
  };

  const handleProductClick = () => {
    if (onProductClick) onProductClick(_id);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    dispatch(
      setSingleCloth({
        _id,
        name,
        discountedPrice,
        originalPrice,
        coverImage,
        viewerCount,
        stock,
        rating,
        sizesAvailable,
      })
    );
    router.push(`/singleCloth/${_id}`); // ✅ Navigate
  };

  return (
    <div
      className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleProductClick}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#FAF5F0]">
        <img
          src={coverImage}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Buttons Bar (Quick View + Add to Cart) */}
        <div className="absolute bottom-0 left-0 right-0 flex">
          <button
            onClick={handleQuickView}
            className="flex-1 bg-[#D69E2E] text-white py-3 font-medium hover:bg-[#B7791F] transition-colors"
          >
            Quick View
          </button>
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-[#1A365D] text-white py-3 font-medium hover:bg-[#2A4365] transition-colors"
          >
            Add to Cart
          </button>
        </div>

        {/* Discount Badge */}
        <div className="absolute top-2 left-2 flex flex-col gap-2">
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
                fill={i < Math.floor(rating) ? "#D69E2E" : "none"}
                stroke={i < Math.floor(rating) ? "#D69E2E" : "#D69E2E"}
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
              <span className="text-[#D69E2E] font-semibold">
                {viewerCount} people
              </span>{" "}
              viewing this now
            </p>
          )}
          {stock && stock < 30 && (
            <p className="text-xs text-red-600 font-semibold">
              Only {stock} left in stock
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
