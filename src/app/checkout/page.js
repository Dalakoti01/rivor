"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { MapPinIcon } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "@/redux/cartSlice"; // adjust path if needed

export default function AddressPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { items } = useSelector((store) => store.cart);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });

  const [orderId, setOrderId] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Generates a random gibberish order ID for display only
  const generateOrderId = () => {
    return "ORD-" + Math.random().toString(36).substring(2, 10).toUpperCase();
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    console.log("items",items)

    if (!items.length) {
      toast.error("Your cart is empty");
      return;
    }

    try {
      // Prepare items array in required schema format
      const formattedItems = items.map((item) => ({
        productId: item.id, // must match your Product model _id
        name: item.name,
        quantity: item.quantity,
        price: item.discountedPrice, // renamed for schema
        size: item.size,
      }));

      const res = await fetch("/api/order/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
          items: formattedItems,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        toast.error(err.message || "Failed to place order");
        return;
      }

      const data = await res.json();

      // Generate frontend order ID
      const id = generateOrderId();
      setOrderId(id);

      // Clear the cart
      dispatch(clearCart());

      toast.success("✅ Your order is placed and you will be contacted in 12 hours");

      setTimeout(() => {
        router.push("/");
      }, 3000);
    } catch (error) {
      console.error("Order placement error:", error);
      toast.error("Something went wrong while placing the order");
    }
  };

  return (
    <div className="bg-[#FAF5F0] min-h-screen py-10 px-4">
      <div className="container mx-auto max-w-2xl bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-bold text-[#1A365D] mb-6 flex items-center gap-2">
          <MapPinIcon size={24} className="text-[#D69E2E]" />
          Shipping Address
        </h1>

        <form onSubmit={handlePlaceOrder} className="space-y-5">
          {[
            "fullName",
            "phone",
            "address",
            "city",
            "state",
            "postalCode",
            "country",
          ].map((field) => (
            <div key={field}>
              <label className="block text-gray-700 mb-1 font-medium">
                {field === "fullName"
                  ? "Full Name"
                  : field === "postalCode"
                  ? "Postal Code"
                  : field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              {field === "address" ? (
                <textarea
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-[#1A365D]"
                />
              ) : (
                <input
                  type={
                    field === "phone" || field === "postalCode" ? "tel" : "text"
                  }
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-[#1A365D]"
                />
              )}
            </div>
          ))}

          <button
            type="submit"
            className="w-full bg-[#D69E2E] text-white py-3 rounded-md font-medium hover:bg-[#B7822A] transition-colors"
          >
            Place Order
          </button>
        </form>

        {orderId && (
          <div className="mt-6 bg-green-50 border border-green-300 rounded-lg p-4 text-green-800">
            <p className="font-semibold">🎉 Order Placed Successfully!</p>
            <p>
              Your Order ID: <span className="font-mono">{orderId}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
