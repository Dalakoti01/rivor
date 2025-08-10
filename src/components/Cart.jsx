'use client';

import { MinusIcon, PlusIcon, TrashIcon, ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { incrementCart, decrementCart, removeFromCart, clearCart } from '@/redux/cartSlice';
import {useRouter} from "next/navigation"

export default function CartPage() {
  const router = useRouter()
  const dispatch = useDispatch();
  const {items} = useSelector((store) => store.cart);

  const getCartTotal = () => {
    return items?.reduce((total, item) => total + item.discountedPrice * item.quantity, 0);
  };

  const handleContinueShopping = () => {
    window.location.href = '/'; // You can replace with Next.js router push if needed
  };

  const handleCheckout = () => {
    router.push("/checkout")
  };

  if (items?.length === 0) {
    return (
      <div className="bg-[#FAF5F0] min-h-screen w-full py-16">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold text-[#1A365D] mb-4">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <button
              onClick={handleContinueShopping}
              className="bg-[#1A365D] cursor-pointer text-white px-6 py-3 rounded-md font-medium hover:bg-[#142C4E] transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF5F0] min-h-screen w-full py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl md:text-3xl font-bold text-[#1A365D] mb-8">Your Shopping Cart</h1>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              {/* Header */}
              <div className="hidden md:grid grid-cols-12 gap-4 p-4 border-b border-gray-100 bg-gray-50">
                <div className="col-span-6 font-medium text-[#1A365D]">Product</div>
                <div className="col-span-2 text-center font-medium text-[#1A365D]">Price</div>
                <div className="col-span-2 text-center font-medium text-[#1A365D]">Quantity</div>
                <div className="col-span-2 text-right font-medium text-[#1A365D]">Total</div>
              </div>

              {items?.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 border-b border-gray-100 items-center"
                >
                  {/* Product */}
                  <div className="col-span-1 md:col-span-6 flex items-center">
                    <div className="w-20 h-20 mr-4 rounded-md overflow-hidden">
                      <img src={item.coverImage} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-medium text-[#1A365D]">{item.name}</h3>
                      <button
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="text-red-500 text-sm flex items-center mt-1 hover:text-red-600"
                      >
                        <TrashIcon size={14} className="mr-1" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="col-span-1 md:col-span-2 md:text-center">
                    <div className="font-medium">
                      {new Intl.NumberFormat('en-IN', {
                        style: 'currency',
                        currency: 'INR',
                        maximumFractionDigits: 0,
                      }).format(item.discountedPrice)}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="col-span-1 md:col-span-2 md:text-center">
                    <div className="flex items-center justify-start md:justify-center">
                      <button
                        onClick={() => dispatch(decrementCart(item.id))}
                        className="w-8 cursor-pointer h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100"
                      >
                        <MinusIcon size={14} />
                      </button>
                      <div className="w-10 h-8 border-t border-b border-gray-300 flex items-center justify-center">
                        {item.quantity}
                      </div>
                      <button
                        onClick={() => dispatch(incrementCart(item.id))}
                        className="w-8 cursor-pointer h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100"
                      >
                        <PlusIcon size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="col-span-1 md:col-span-2 md:text-right font-bold text-[#1A365D]">
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    }).format(item.discountedPrice * item.quantity)}
                  </div>
                </div>
              ))}

              {/* Actions */}
              <div className="p-4 flex flex-wrap justify-between gap-4">
                <button
                  onClick={handleContinueShopping}
                  className="flex items-center text-[#1A365D] cursor-pointer hover:text-[#D69E2E] transition-colors"
                >
                  <ArrowLeftIcon size={16} className="mr-1" />
                  <span>Continue Shopping</span>
                </button>
                <button
                  onClick={() => dispatch(clearCart())}
                  className="text-red-500 cursor-pointer hover:text-red-600 transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-[#1A365D] mb-4">Order Summary</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    }).format(getCartTotal())}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">
                    {getCartTotal() > 5000
                      ? 'Free'
                      : new Intl.NumberFormat('en-IN', {
                          style: 'currency',
                          currency: 'INR',
                          maximumFractionDigits: 0,
                        }).format(299)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    }).format(getCartTotal() * 0.18)}
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between">
                  <span className="font-bold text-[#1A365D]">Total</span>
                  <span className="font-bold text-[#1A365D]">
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    }).format(
                      getCartTotal() +
                        (getCartTotal() > 5000 ? 0 : 299) +
                        getCartTotal() * 0.18
                    )}
                  </span>
                </div>
              </div>

              {/* Coupon Code */}
              <div className="mb-6">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-[#1A365D]"
                  />
                  <button className="bg-gray-200 text-[#1A365D] px-4 py-2 rounded-md font-medium hover:bg-gray-300 transition-colors">
                    Apply
                  </button>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full cursor-pointer bg-[#D69E2E] text-white py-3 rounded-md font-medium hover:bg-[#B7822A] transition-colors flex items-center justify-center"
              >
                <span>Proceed to Checkout</span>
                <ArrowRightIcon size={16} className="ml-2" />
              </button>

              {/* Free Shipping Notice */}
              {getCartTotal() < 5000 && (
                <div className="mt-4 text-center text-sm text-gray-600">
                  Add{' '}
                  <span className="text-[#D69E2E] font-medium">
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    }).format(5000 - getCartTotal())}
                  </span>{' '}
                  more to get FREE shipping!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
