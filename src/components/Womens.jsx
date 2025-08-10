"use client";

import React, { useRef, useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  FilterIcon,
  GridIcon,
  ListIcon,
} from "lucide-react";
import { useSelector } from "react-redux";
import { ProductCard } from "./ProductCard";

const WomenPage = ({ onProductClick }) => {
  const collectionRef = useRef(null);
  const scrollToCollection = () => {
    collectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  const currentDate = new Date();
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(currentDate);

  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("all");

  const { allCloths } = useSelector(
    (store) => store.cloth || { allCloths: [] }
  );
  const womenCloth = (allCloths || []).filter(
    (cloth) => cloth.category === "female"
  );

  // Apply category filter (Saree, Suit, Jeans, All)
  const filteredWomenCloth = womenCloth.filter((cloth) => {
    if (categoryFilter === "all") return true;
    const lowerName = (cloth.name || "").toLowerCase();
    if (categoryFilter === "saree")
      return lowerName.includes("saree") || lowerName.includes("sari");
    if (categoryFilter === "suit")
      return (
        lowerName.includes("suit") ||
        lowerName.includes("salwar") ||
        lowerName.includes("kurta")
      );
    if (categoryFilter === "jeans") return lowerName.includes("jeans");
    return true;
  });

  // Helper to get numeric price safely
  const priceOf = (p) => p?.discountedPrice ?? p?.price ?? 0;

  // Apply sorting
  const sortedWomenCloth = [...filteredWomenCloth].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return priceOf(a) - priceOf(b);
      case "price-high":
        return priceOf(b) - priceOf(a);
      case "newest": {
        const dateA = new Date(a.createdAt || a.dateAdded || 0);
        const dateB = new Date(b.createdAt || b.dateAdded || 0);
        return dateB - dateA;
      }
      case "featured":
        return (b.viewerCount || 0) - (a.viewerCount || 0);
      default:
        return 0;
    }
  });

  return (
    <div className="bg-[#FAF5F0] min-h-screen w-full">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#1A365D] to-[#2D4A73] overflow-hidden">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 text-white mb-8 md:mb-0 md:pr-12">
              <span className="inline-block bg-[#D69E2E] text-white px-3 py-1 rounded-full text-sm font-medium mb-4">
                JUST DROPPED
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Discover Our Latest{" "}
                <span className="text-[#D69E2E]">Creations</span>
              </h1>
              <p className="text-white/90 text-lg mb-8">
                Be the first to experience our newest designs that combine
                traditional craftsmanship with contemporary aesthetics.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={scrollToCollection}
                  className="bg-white text-[#1A365D] px-6 py-3 rounded-md font-medium hover:bg-[#D69E2E] hover:text-white transition-colors"
                >
                  Shop Now
                </button>
                <button
                  onClick={scrollToCollection}
                  className="border border-white text-white px-6 py-3 rounded-md font-medium hover:bg-white/10 transition-colors"
                >
                  View Lookbook
                </button>
              </div>
            </div>
            <div className="md:w-1/2 relative">
              <div className="relative h-[400px] w-full rounded-lg overflow-hidden shadow-xl">
                <img
                  src="https://images.pexels.com/photos/33337899/pexels-photo-33337899.jpeg"
                  alt="New Arrivals Collection"
                  className="w-full object-center h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <p className="text-white font-medium">
                    Royal Heritage Collection
                  </p>
                  <p className="text-[#D69E2E]">Launching {formattedDate}</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-[#D69E2E] text-white p-3 rounded-full shadow-lg">
                <p className="text-sm font-bold">NEW</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <div className="text-sm text-gray-600">
          <a href="/" className="hover:text-[#D69E2E] transition-colors">
            Home
          </a>
          <span className="mx-2">/</span>
          <span className="text-[#1A365D] font-medium">Women's Collection</span>
        </div>
      </div>

      {/* Product Listing Section */}
      <div className="container mx-auto px-4 py-8">
        {/* Filters and Sorting */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 space-y-4 md:space-y-0">
          <button
            className="flex items-center gap-2 md:hidden bg-white px-4 py-2 rounded-md shadow-sm"
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <FilterIcon size={18} />
            <span>Filters</span>
            {filtersOpen ? (
              <ArrowUpIcon size={16} />
            ) : (
              <ArrowDownIcon size={16} />
            )}
          </button>

          <div className="hidden md:block">
            <span className="text-[#1A365D] font-medium">
              Showing {filteredWomenCloth.length} results
            </span>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto justify-between">
            <div className="flex items-center gap-2">
              <button
                className={`p-1 rounded ${
                  viewMode === "grid" ? "text-[#D69E2E]" : "text-gray-500"
                }`}
                onClick={() => setViewMode("grid")}
              >
                <GridIcon size={20} />
              </button>
              <button
                className={`p-1 rounded ${
                  viewMode === "list" ? "text-[#D69E2E]" : "text-gray-500"
                }`}
                onClick={() => setViewMode("list")}
              >
                <ListIcon size={20} />
              </button>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-600 mr-2">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-gray-200 rounded-md px-3 py-1 focus:outline-none focus:border-[#1A365D]"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Filters Panel */}
        {filtersOpen && (
          <div className="md:hidden bg-white p-4 rounded-md shadow-sm mb-6">
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                className={`px-3 py-2 rounded-md text-sm ${
                  categoryFilter === "all"
                    ? "bg-[#1A365D] text-white"
                    : "border"
                }`}
                onClick={() => {
                  setCategoryFilter("all");
                  setFiltersOpen(false);
                }}
              >
                All Products
              </button>
              <button
                className={`px-3 py-2 rounded-md text-sm ${
                  categoryFilter === "saree"
                    ? "bg-[#1A365D] text-white"
                    : "border"
                }`}
                onClick={() => {
                  setCategoryFilter("saree");
                  setFiltersOpen(false);
                }}
              >
                Saree
              </button>
              <button
                className={`px-3 py-2 rounded-md text-sm ${
                  categoryFilter === "suit"
                    ? "bg-[#1A365D] text-white"
                    : "border"
                }`}
                onClick={() => {
                  setCategoryFilter("suit");
                  setFiltersOpen(false);
                }}
              >
                Suit
              </button>
              <button
                className={`px-3 py-2 rounded-md text-sm ${
                  categoryFilter === "jeans"
                    ? "bg-[#1A365D] text-white"
                    : "border"
                }`}
                onClick={() => {
                  setCategoryFilter("jeans");
                  setFiltersOpen(false);
                }}
              >
                Jeans
              </button>
            </div>

            <button className="w-full bg-[#1A365D] text-white py-2 rounded-md">
              Apply Filters
            </button>
          </div>
        )}

        {/* Main Content */}
        <div ref={collectionRef} className="flex flex-col md:flex-row gap-8">
          {/* Desktop Sidebar Filters */}
          <div className="hidden md:block w-64 bg-white p-6 rounded-lg shadow-sm h-fit">
            <h3 className="text-lg font-semibold mb-4 text-[#1A365D]">
              Categories
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  className={`block w-full text-left px-3 py-2 rounded-md ${
                    categoryFilter === "all"
                      ? "bg-[#1A365D] text-white"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setCategoryFilter("all")}
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  className={`block w-full text-left px-3 py-2 rounded-md ${
                    categoryFilter === "saree"
                      ? "bg-[#1A365D] text-white"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setCategoryFilter("saree")}
                >
                  Saree
                </button>
              </li>
              <li>
                <button
                  className={`block w-full text-left px-3 py-2 rounded-md ${
                    categoryFilter === "suit"
                      ? "bg-[#1A365D] text-white"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setCategoryFilter("suit")}
                >
                  Suit
                </button>
              </li>
              <li>
                <button
                  className={`block w-full text-left px-3 py-2 rounded-md ${
                    categoryFilter === "jeans"
                      ? "bg-[#1A365D] text-white"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setCategoryFilter("jeans")}
                >
                  Jeans
                </button>
              </li>
            </ul>
          </div>

          {/* Product Grid/List */}
          <div className="flex-1">
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedWomenCloth.map((product) => (
                  <ProductCard
                    key={product.id}
                    {...product}
                    onProductClick={onProductClick}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {sortedWomenCloth.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col sm:flex-row bg-white rounded-lg overflow-hidden shadow-sm cursor-pointer"
                    onClick={() => onProductClick && onProductClick(product.id)}
                  >
                    <div className="sm:w-1/3 relative aspect-[3/4] sm:aspect-auto">
                      <img
                        src={product.coverImage || product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      {product.badge && (
                        <span className="absolute top-2 left-2 bg-[#D69E2E] text-white text-xs font-semibold px-2 py-1 rounded">
                          {product.badge}
                        </span>
                      )}
                    </div>
                    <div className="p-6 sm:w-2/3">
                      <h3 className="text-lg font-medium text-[#1A365D]">
                        {product.name}
                      </h3>
                      <div className="flex items-center mt-2 mb-4">
                        <span className="font-semibold text-[#1A365D] text-lg">
                          {new Intl.NumberFormat("en-IN", {
                            style: "currency",
                            currency: "INR",
                            maximumFractionDigits: 0,
                          }).format(
                            product.discountedPrice ?? product.price ?? 0
                          )}
                        </span>
                        {(product.originalPrice || product.price) &&
                          (product.originalPrice ? (
                            <span className="ml-2 text-gray-500 line-through">
                              {new Intl.NumberFormat("en-IN", {
                                style: "currency",
                                currency: "INR",
                                maximumFractionDigits: 0,
                              }).format(product.originalPrice)}
                            </span>
                          ) : null)}
                      </div>
                      <p className="text-gray-600 mb-4">
                        {product.description ||
                          "Beautifully crafted — perfect for special occasions."}
                      </p>
                      <div className="space-y-2 mb-4">
                        {product.viewerCount && (
                          <p className="text-sm text-gray-600">
                            <span className="text-[#D69E2E] font-semibold">
                              {product.viewerCount} people
                            </span>{" "}
                            viewing this now
                          </p>
                        )}
                        {product.stock && product.stock < 10 && (
                          <p className="text-sm text-red-600 font-semibold">
                            Only {product.stock} left in stock
                          </p>
                        )}
                      </div>
                      <div className="flex space-x-3">
                        <button className="bg-[#1A365D] text-white px-4 py-2 rounded-md hover:bg-[#142C4E] transition-colors flex-grow sm:flex-grow-0">
                          Add to Cart
                        </button>
                        <button className="border border-[#1A365D] text-[#1A365D] px-4 py-2 rounded-md hover:bg-[#1A365D] hover:text-white transition-colors">
                          Quick View
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {sortedWomenCloth.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">
                  No products found matching your criteria.
                </p>
                <button
                  onClick={() => setCategoryFilter("all")}
                  className="bg-[#1A365D] text-white px-6 py-2 rounded-md"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WomenPage;
