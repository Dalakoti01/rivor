"use client";

import React, { useRef, useState } from "react";
import {
  ArrowRightIcon,
  TruckIcon,
  BadgeCheckIcon,
  RefreshCwIcon,
} from "lucide-react";
import { ProductCard } from "./ProductCard";
import useGetAllCloths from "@/hooks/useGetAllCloths";

const Dashboard = () => {
  const collectionRef = useRef(null);
  const scrollToCollection = () => {
    collectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const allCloths = useGetAllCloths();
  const [showAll, setShowAll] = useState(false);

  // keep your saleEndTime variable (was in original MainDashboard)
  const saleEndTime = new Date();
  saleEndTime.setHours(saleEndTime.getHours() + 24);

  const displayedProducts = showAll ? allCloths : allCloths.slice(0, 4);

  return (
    <div className="w-full">
      {/* HERO SECTION - only this has the #1A365D background */}
      <section className="min-h-screen mb-10" style={{ backgroundColor: "#1A365D" }}>
        <div className="container mx-auto px-6 py-8">
          {/* Header */}
          <header className="flex justify-between items-center mb-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 rounded-full" style={{ backgroundColor: "#D69E2E" }}></div>
              <div className="w-6 h-6 rounded-full" style={{ backgroundColor: "#FAF5F0", opacity: 0.7 }}></div>
              <div className="w-6 h-6 rounded-full border-2" style={{ borderColor: "#FAF5F0" }}></div>
            </div>

            {/* optional menu button (kept commented as in original) */}
            {/* <button className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FAF5F0' }}>
              <div className="w-6 h-0.5" style={{ backgroundColor: '#1A365D' }}></div>
              <div className="w-6 h-0.5 mt-1.5" style={{ backgroundColor: '#1A365D' }}></div>
              <div className="w-6 h-0.5 mt-1.5" style={{ backgroundColor: '#1A365D' }}></div>
            </button> */}
          </header>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-light leading-tight" style={{ color: "#FAF5F0" }}>
                Discover Rivor Premium Fashion
                <br />
              </h1>

              <p className="text-lg opacity-80 leading-relaxed max-w-lg" style={{ color: "#FAF5F0" }}>
                Professional copy that highlights Rivor as a premium fashion brand focusing on contemporary design, timeless elegance, and sophisticated style
              </p>

              <button
                onClick={scrollToCollection}
                className="group cursor-pointer flex items-center space-x-4 px-8 py-4 rounded-full transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: "#D69E2E" }}
              >
                <div className="w-6 h-6 rounded-full" style={{ backgroundColor: "#1A365D" }}></div>
                <span className="text-lg font-medium" style={{ color: "#1A365D" }}>
                  Explore the collection
                </span>
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="#1A365D" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>

            {/* Right Content - Model Image */}
            <div className="relative">
              <div className="relative w-full h-[600px] rounded-3xl overflow-hidden" style={{ backgroundColor: "#D69E2E" }}>
                <img
                  src="https://images.pexels.com/photos/1642228/pexels-photo-1642228.jpeg"
                  alt="Rivor Fashion Model"
                  className="object-cover w-full h-full"
                />
              </div>

              {/* Floating add button */}
              <button
                className="absolute bottom-6 right-6 w-14 h-14 rounded-full border-2 flex items-center justify-center hover:scale-110 transition-transform"
                style={{ borderColor: "#FAF5F0", backgroundColor: "transparent" }}
              >
                <svg className="w-6 h-6" fill="none" stroke="#FAF5F0" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges (kept exactly as in MainDashboard) */}
      <section className="py-8 bg-[#FAF5F0]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center justify-center">
              <TruckIcon size={24} className="text-[#D69E2E] mr-3" />
              <div>
                <h3 className="font-medium text-[#1A365D]">Free Shipping</h3>
                <p className="text-sm text-gray-600">On orders above ₹5,000</p>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <BadgeCheckIcon size={24} className="text-[#D69E2E] mr-3" />
              <div>
                <h3 className="font-medium text-[#1A365D]">Authentic Products</h3>
                <p className="text-sm text-gray-600">100% genuine handcrafted items</p>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <RefreshCwIcon size={24} className="text-[#D69E2E] mr-3" />
              <div>
                <h3 className="font-medium text-[#1A365D]">Easy Returns</h3>
                <p className="text-sm text-gray-600">10-day hassle-free returns</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products (this is the scroll target) */}
      <section ref={collectionRef} className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1A365D]">Featured Collection</h2>
            <p className="text-gray-600 mt-2">Handpicked luxury pieces for your wardrobe</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedProducts.map((product) => (
              <ProductCard key={product._id} {...product} />
            ))}
          </div>

          {allCloths.length > 4 && (
            <div className="text-center mt-10">
              <button
                onClick={() => setShowAll(!showAll)}
                className="inline-flex cursor-pointer items-center gap-2 bg-[#1A365D] text-white px-6 py-3 rounded-md font-medium hover:bg-[#142C4E] transition-colors"
              >
                <span>{showAll ? "Show Less" : "View All Products"}</span>
                <ArrowRightIcon size={16} />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
