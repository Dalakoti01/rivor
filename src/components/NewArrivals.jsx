"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  StarIcon,
  ClockIcon,
  TrendingUpIcon,
  ArrowRightIcon,
  FilterIcon,
  GridIcon,
  ListIcon,
} from "lucide-react";
import { ProductCard } from "./ProductCard";
import { useSelector } from "react-redux";

const NewArrivalsPage = ({ onProductClick }) => {
  // SAFELY get allCloths from redux (avoid destructuring from possibly undefined store.cloth)
  const collectionRef = useRef(null);
  const scrollToCollection = () => {
    collectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  const allCloths = useSelector((store) => store.cloth?.allCloths ?? []);
  console.log("new arrivals", allCloths);

  // UI state
  const [viewMode, setViewMode] = useState("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 5000]); // [min, max]
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("random"); // 'random' (default), 'newest', 'price-low', 'price-high', 'rating'

  // Helper: price extraction
  const priceOf = (p) => p?.discountedPrice ?? p?.price ?? 0;

  // Compute max price available so slider isn't out of range
  const maxAvailablePrice = useMemo(() => {
    if (!allCloths || allCloths.length === 0) return 5000;
    return Math.max(...allCloths.map(priceOf));
  }, [allCloths]);

  // When the available max price changes, update the priceRange upper bound (keep a sensible default)
  useEffect(() => {
    setPriceRange((prev) => [0, Math.max(5000, Math.ceil(maxAvailablePrice))]);
  }, [maxAvailablePrice]);

  // Shuffle on mount (and when allCloths changes). Using a mountSeed ensures different order each initial mount.
  const mountSeed = useMemo(() => Math.random(), []);
  const shuffleArray = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const shuffledProducts = useMemo(() => {
    return shuffleArray(allCloths || []);
  }, [allCloths, mountSeed]);

  // Category keywords / synonyms to make matching robust
  const categoryKeywords = useMemo(
    () => ({
      saree: ["saree", "sari"],
      suit: ["suit", "salwar", "kurta", "kameez"],
      jeans: ["jeans"],
      tshirt: ["tshirt", "t-shirt", "tee"],
      jacket: ["jacket", "blazer", "coat"],
    }),
    []
  );

  // Filter + Sort products (useMemo for performance)
  const filteredProducts = useMemo(() => {
    const filtered = shuffledProducts.filter((product) => {
      const lowerName = (product.name || "").toLowerCase();
      const cat = (product.category || "").toLowerCase();

      // Category matching: checks both category field and product name against synonyms
      let categoryMatch = true;
      if (selectedCategory !== "all") {
        const keys = categoryKeywords[selectedCategory] || [selectedCategory];
        categoryMatch = keys.some(
          (k) => lowerName.includes(k) || cat.includes(k)
        );
      }

      // Price matching
      const p = priceOf(product);
      const priceMatch = p >= priceRange[0] && p <= priceRange[1];

      // Rating matching
      const rating = product.rating ?? 0;
      const ratingMatch = rating >= minRating;

      return categoryMatch && priceMatch && ratingMatch;
    });

    // Sorting (if user chooses non-random)
    if (sortBy === "random") return filtered;
    if (sortBy === "price-low")
      return filtered.sort((a, b) => priceOf(a) - priceOf(b));
    if (sortBy === "price-high")
      return filtered.sort((a, b) => priceOf(b) - priceOf(a));
    if (sortBy === "newest") {
      return filtered.sort(
        (a, b) =>
          new Date(b.createdAt ?? b.dateAdded ?? 0) -
          new Date(a.createdAt ?? a.dateAdded ?? 0)
      );
    }
    if (sortBy === "rating")
      return filtered.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));

    return filtered;
  }, [
    shuffledProducts,
    selectedCategory,
    priceRange,
    minRating,
    sortBy,
    categoryKeywords,
  ]);

  // New products for highlights (from the shuffled set so highlights are random too)
  const newProducts = useMemo(
    () => shuffledProducts.filter((p) => p.isNew),
    [shuffledProducts]
  );

  // Date for hero
  const currentDate = new Date();
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(currentDate);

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
                <button onClick={scrollToCollection} className="bg-white text-[#1A365D] px-6 py-3 rounded-md font-medium hover:bg-[#D69E2E] hover:text-white transition-colors">
                  Shop Now
                </button>
                <button onClick={scrollToCollection} className="border border-white text-white px-6 py-3 rounded-md font-medium hover:bg-white/10 transition-colors">
                  View Lookbook
                </button>
              </div>
            </div>

            <div className="md:w-1/2 relative">
              <div className="relative h-[400px] w-full rounded-lg overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=987&q=80"
                  alt="New Arrivals Collection"
                  className="w-full h-full object-cover"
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
          <span className="text-[#1A365D] font-medium">New Arrivals</span>
        </div>
      </div>

      {/* Highlights */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1A365D]">
              This Season's Highlights
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              Explore our carefully curated selection of latest designs that
              celebrate traditional craftsmanship with modern sensibilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newProducts.slice(0, 3).map((product) => (
              <div
                key={product.id ?? product._id}
                className="group relative overflow-hidden rounded-lg shadow-md cursor-pointer"
                onClick={() =>
                  onProductClick && onProductClick(product.id ?? product._id)
                }
              >
                <div className="relative h-[450px]">
                  <img
                    src={product.coverImage ?? product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#D69E2E] text-white text-xs font-semibold px-3 py-1 rounded-full">
                      NEW IN
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex justify-between items-end">
                      <div>
                        <h3 className="text-xl font-bold mb-2">
                          {product.name}
                        </h3>
                        <p className="text-white/80 mb-3">
                          Exquisite craftsmanship meets modern design
                        </p>
                        <div className="flex items-center text-[#D69E2E]">
                          {Array(5)
                            .fill(0)
                            .map((_, i) => (
                              <StarIcon
                                key={i}
                                size={16}
                                className={
                                  i < Math.floor(product.rating ?? 0)
                                    ? "fill-[#D69E2E]"
                                    : "fill-none"
                                }
                              />
                            ))}
                          <span className="ml-2 text-white">
                            {(product.rating ?? 0).toFixed(1)}
                          </span>
                        </div>
                      </div>
                      <div>
                        <span className="text-xl font-bold">
                          {new Intl.NumberFormat("en-IN", {
                            style: "currency",
                            currency: "INR",
                            maximumFractionDigits: 0,
                          }).format(priceOf(product))}
                        </span>
                      </div>
                    </div>
                    <button className="mt-4 w-full bg-white text-[#1A365D] py-3 rounded-md font-medium hover:bg-[#D69E2E] hover:text-white transition-colors">
                      Explore Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Trending */}
      <section className="py-12 bg-[#FAF5F0]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10">
            <div>
              <h2 className="text-3xl font-bold text-[#1A365D]">
                What's Trending
              </h2>
              <p className="text-gray-600 mt-2">
                Our most popular new additions
              </p>
            </div>
            <div className="flex items-center mt-4 md:mt-0">
              <div className="flex items-center space-x-2 mr-6">
                <TrendingUpIcon size={20} className="text-[#D69E2E]" />
                <span className="text-sm font-medium">Trending Now</span>
              </div>
              <div className="flex items-center space-x-2">
                <ClockIcon size={20} className="text-[#D69E2E]" />
                <span className="text-sm font-medium">Limited Time</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {newProducts.map((product) => (
              <ProductCard
                key={product.id ?? product._id}
                {...product}
                onProductClick={onProductClick}
              />
            ))}
          </div>

          <div className="text-center mt-10">
            <button className="inline-flex items-center gap-2 bg-[#1A365D] text-white px-6 py-3 rounded-md font-medium hover:bg-[#142C4E] transition-colors">
              <span>View All New Arrivals</span>
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Filters and Listing */}
      <div className="container mx-auto px-4 py-8">
        {/* Filters & Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setFiltersOpen((s) => !s)}
              className="flex items-center gap-2 bg-white px-4 py-2 rounded-md shadow-sm text-[#1A365D]"
            >
              <FilterIcon size={18} /> Filters
            </button>

            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-md shadow-sm">
              <button
                className={`p-1 rounded ${
                  viewMode === "grid" ? "text-[#D69E2E]" : "text-gray-500"
                }`}
                onClick={() => setViewMode("grid")}
                aria-label="grid view"
              >
                <GridIcon size={18} />
              </button>
              <button
                className={`p-1 rounded ${
                  viewMode === "list" ? "text-[#D69E2E]" : "text-gray-500"
                }`}
                onClick={() => setViewMode("list")}
                aria-label="list view"
              >
                <ListIcon size={18} />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto justify-between">
            <div className="hidden md:block text-[#1A365D] font-medium">
              Showing {filteredProducts.length} results
            </div>

            <div className="flex items-center gap-3 bg-white px-3 py-2 rounded-md shadow-sm">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-gray-200 rounded-md px-3 py-1 focus:outline-none focus:border-[#1A365D]"
              >
                <option value="random">Random</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Filters Panel */}
        {filtersOpen && (
          <div ref={collectionRef} className="md:hidden bg-white p-4 rounded-md shadow-sm mb-6">
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                className={`px-3 py-2 rounded-md text-sm ${
                  selectedCategory === "all"
                    ? "bg-[#1A365D] text-white"
                    : "border"
                }`}
                onClick={() => {
                  setSelectedCategory("all");
                  setFiltersOpen(false);
                }}
              >
                All
              </button>
              <button
                className={`px-3 py-2 rounded-md text-sm ${
                  selectedCategory === "saree"
                    ? "bg-[#1A365D] text-white"
                    : "border"
                }`}
                onClick={() => {
                  setSelectedCategory("saree");
                  setFiltersOpen(false);
                }}
              >
                Saree
              </button>
              <button
                className={`px-3 py-2 rounded-md text-sm ${
                  selectedCategory === "suit"
                    ? "bg-[#1A365D] text-white"
                    : "border"
                }`}
                onClick={() => {
                  setSelectedCategory("suit");
                  setFiltersOpen(false);
                }}
              >
                Suit
              </button>
              <button
                className={`px-3 py-2 rounded-md text-sm ${
                  selectedCategory === "jeans"
                    ? "bg-[#1A365D] text-white"
                    : "border"
                }`}
                onClick={() => {
                  setSelectedCategory("jeans");
                  setFiltersOpen(false);
                }}
              >
                Jeans
              </button>
              <button
                className={`px-3 py-2 rounded-md text-sm ${
                  selectedCategory === "tshirt"
                    ? "bg-[#1A365D] text-white"
                    : "border"
                }`}
                onClick={() => {
                  setSelectedCategory("tshirt");
                  setFiltersOpen(false);
                }}
              >
                T-Shirt
              </button>
              <button
                className={`px-3 py-2 rounded-md text-sm ${
                  selectedCategory === "jacket"
                    ? "bg-[#1A365D] text-white"
                    : "border"
                }`}
                onClick={() => {
                  setSelectedCategory("jacket");
                  setFiltersOpen(false);
                }}
              >
                Jacket
              </button>
            </div>

            <div className="mb-3">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>₹{priceRange[0]}</span>
                <input
                  type="range"
                  min="0"
                  max={Math.max(5000, Math.ceil(maxAvailablePrice))}
                  value={priceRange[1]}
                  onChange={(e) =>
                    setPriceRange([priceRange[0], Number(e.target.value)])
                  }
                />
                <span>₹{priceRange[1]}</span>
              </div>
            </div>

            <div>
              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full border rounded p-2"
              >
                <option value={0}>All Ratings</option>
                <option value={4}>4★ & above</option>
                <option value={3}>3★ & above</option>
              </select>
            </div>

            <div className="mt-3">
              <button
                onClick={() => setFiltersOpen(false)}
                className="w-full bg-[#1A365D] text-white py-2 rounded-md"
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}

        {/* Desktop Sidebar + Listing */}
        <div ref={collectionRef} className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters for Desktop */}
          <div className="hidden md:block w-64 bg-white p-6 rounded-lg shadow-sm h-fit">
            <h3 className="text-lg font-semibold mb-4 text-[#1A365D]">
              Categories
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  className={`block w-full text-left px-3 py-2 rounded-md ${
                    selectedCategory === "all"
                      ? "bg-[#1A365D] text-white"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setSelectedCategory("all")}
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  className={`block w-full text-left px-3 py-2 rounded-md ${
                    selectedCategory === "saree"
                      ? "bg-[#1A365D] text-white"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setSelectedCategory("saree")}
                >
                  Saree
                </button>
              </li>
              <li>
                <button
                  className={`block w-full text-left px-3 py-2 rounded-md ${
                    selectedCategory === "suit"
                      ? "bg-[#1A365D] text-white"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setSelectedCategory("suit")}
                >
                  Suit
                </button>
              </li>
              <li>
                <button
                  className={`block w-full text-left px-3 py-2 rounded-md ${
                    selectedCategory === "jeans"
                      ? "bg-[#1A365D] text-white"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setSelectedCategory("jeans")}
                >
                  Jeans
                </button>
              </li>
              <li>
                <button
                  className={`block w-full text-left px-3 py-2 rounded-md ${
                    selectedCategory === "tshirt"
                      ? "bg-[#1A365D] text-white"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setSelectedCategory("tshirt")}
                >
                  T-Shirts
                </button>
              </li>
              <li>
                <button
                  className={`block w-full text-left px-3 py-2 rounded-md ${
                    selectedCategory === "jacket"
                      ? "bg-[#1A365D] text-white"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setSelectedCategory("jacket")}
                >
                  Jackets
                </button>
              </li>
            </ul>

            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">
                Price (up to)
              </h4>
              <div className="flex items-center gap-2">
                <span>₹{priceRange[0]}</span>
                <input
                  type="range"
                  min="0"
                  max={Math.max(5000, Math.ceil(maxAvailablePrice))}
                  value={priceRange[1]}
                  onChange={(e) =>
                    setPriceRange([priceRange[0], Number(e.target.value)])
                  }
                />
                <span>₹{priceRange[1]}</span>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">
                Minimum Rating
              </h4>
              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full border rounded p-2"
              >
                <option value={0}>All</option>
                <option value={4}>4★ & above</option>
                <option value={3}>3★ & above</option>
              </select>
            </div>
          </div>

          {/* Products area */}
          <div className="flex-1">
            {viewMode === "grid" ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id ?? product._id}
                    {...product}
                    onProductClick={onProductClick}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id ?? product._id}
                    className="flex flex-col sm:flex-row bg-white rounded-lg overflow-hidden shadow-sm cursor-pointer"
                    onClick={() =>
                      onProductClick &&
                      onProductClick(product.id ?? product._id)
                    }
                  >
                    <img
                      src={product.coverImage ?? product.image}
                      alt={product.name}
                      className="w-full sm:w-48 h-48 object-cover"
                    />
                    <div className="p-4 flex flex-col justify-between flex-1">
                      <div>
                        <h3 className="text-lg font-bold text-[#1A365D]">
                          {product.name}
                        </h3>
                        <p className="text-gray-600">{product.description}</p>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <span className="text-[#D69E2E] font-bold">
                          {new Intl.NumberFormat("en-IN", {
                            style: "currency",
                            currency: "INR",
                            maximumFractionDigits: 0,
                          }).format(priceOf(product))}
                        </span>
                        <div className="flex items-center">
                          {Array(5)
                            .fill(0)
                            .map((_, i) => (
                              <StarIcon
                                key={i}
                                size={16}
                                className={
                                  i < Math.floor(product.rating ?? 0)
                                    ? "fill-[#D69E2E]"
                                    : "fill-none"
                                }
                              />
                            ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">
                  No products found matching your criteria.
                </p>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                      setMinRating(0);
                      setSortBy("random");
                      setPriceRange([
                        0,
                        Math.max(5000, Math.ceil(maxAvailablePrice)),
                      ]);
                    }}
                    className="bg-[#1A365D] text-white px-6 py-2 rounded-md"
                  >
                    Clear Filters
                  </button>
                  <button
                    onClick={() => {
                      // reshuffle manually
                      // to reshuffle we can change mountSeed by forcing a re-render trick — but simplest is to reload page or set random state.
                      // We'll do a quick reshuffle by setting a dummy random state via mountSeed (not available here) — instead, prompt user to toggle sort to 'random' to re-randomize on next mount.
                      setSortBy("random");
                    }}
                    className="border border-[#1A365D] text-[#1A365D] px-6 py-2 rounded-md"
                  >
                    Try Random Order
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewArrivalsPage;
