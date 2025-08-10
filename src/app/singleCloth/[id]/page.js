'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '@/redux/cartSlice';
import toast from 'react-hot-toast';

export default function SingleClothPage() {
  const router = useRouter()
  const { id } = useParams();
  const dispatch = useDispatch();
  const [singleCloth, setSingleCloth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(null);
  const { singleCloth: clothFromRedux } = useSelector((store) => store.cloth);

  useEffect(() => {
    if (!id) return;

    if (clothFromRedux) {
      setSingleCloth(clothFromRedux);
      setLoading(false);
      return;
    }

    const fetchCloth = async () => {
      try {
        const res = await axios.get(`/api/cloth/getSingleCloth/${id}`);
        if (res.data.success) {
          setSingleCloth(res.data.singleCloth);
        } else {
          setError(res.data.message || 'Cloth not found');
        }
      } catch (err) {
        console.error('Error fetching cloth:', err);
        setError('Failed to load cloth details');
      } finally {
        setLoading(false);
      }
    };

    fetchCloth();
  }, [id, clothFromRedux]);

  const handleIncrease = () => {
    if (quantity < singleCloth.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size before adding to cart");
      return;
    }

    dispatch(
      addToCart({
        id: singleCloth._id,
        name: singleCloth.name,
        discountedPrice: singleCloth.discountedPrice,
        originalPrice: singleCloth.originalPrice,
        coverImage: singleCloth.coverImage,
        viewerCount: singleCloth.viewerCount,
        stock: singleCloth.stock,
        rating: singleCloth.rating,
        size: selectedSize,
        quantity: quantity
      })
    );

    toast.success(`${quantity} × ${singleCloth.name} added to cart`);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      toast.error("Please select a size before adding to cart");
      return;
    }

    dispatch(
      addToCart({
        id: singleCloth._id,
        name: singleCloth.name,
        discountedPrice: singleCloth.discountedPrice,
        originalPrice: singleCloth.originalPrice,
        coverImage: singleCloth.coverImage,
        viewerCount: singleCloth.viewerCount,
        stock: singleCloth.stock,
        rating: singleCloth.rating,
        size: selectedSize,
        quantity: quantity
      })
    );

    toast.success(`${quantity} × ${singleCloth.name} added to cart`);
    router.push("/cart")
    
  };

  if (loading) return <p className="p-6 text-lg">Loading cloth details...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  const totalPrice = singleCloth.discountedPrice * quantity;
  const remainingStock = singleCloth.stock - quantity;

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white rounded-lg shadow-lg">
      {/* Image */}
      <div className="w-full flex justify-center mb-6">
        <img
          src={singleCloth.coverImage}
          alt={singleCloth.name}
          className="max-w-sm rounded-lg shadow-lg border"
        />
      </div>

      {/* Name */}
      <h1 className="text-3xl font-bold mb-2">{singleCloth.name}</h1>
      <p className="text-lg text-gray-600 mb-4">{singleCloth.description}</p>

      {/* Price */}
      <div className="flex items-center gap-4 mb-4">
        <span className="text-2xl font-semibold text-green-600">
          ₹{totalPrice}
        </span>
        <span className="text-lg line-through text-gray-500">
          ₹{singleCloth.originalPrice * quantity}
        </span>
      </div>

      {/* Quantity Selector */}
      <div className="flex items-center gap-4 mb-4">
        <button
          onClick={handleDecrease}
          className="px-3 py-1 border rounded-md bg-gray-200 hover:bg-gray-300"
        >
          −
        </button>
        <span className="text-lg">{quantity}</span>
        <button
          onClick={handleIncrease}
          className="px-3 py-1 border rounded-md bg-gray-200 hover:bg-gray-300"
        >
          +
        </button>
        <p className={`ml-4 ${remainingStock > 0 ? 'text-green-600' : 'text-red-600'}`}>
          {remainingStock > 0
            ? `${remainingStock} remaining`
            : 'Out of stock'}
        </p>
      </div>

      {/* Rating */}
      <p className="text-yellow-500 mb-4">⭐ {singleCloth.rating}</p>

      {/* Sizes */}
      {singleCloth.sizesAvailable?.length > 0 && (
        <div className="mb-4">
          <h2 className="text-lg font-medium mb-2">Available Sizes:</h2>
          <div className="flex gap-2">
            {singleCloth.sizesAvailable.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-3 py-1 border rounded-md transition-colors ${
                  selectedSize === size
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={handleAddToCart}
          className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
