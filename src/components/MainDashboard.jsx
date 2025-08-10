'use client';

import { useState } from 'react';
import { ArrowRightIcon, TruckIcon, BadgeCheckIcon, RefreshCwIcon } from 'lucide-react';
import { ProductCard } from './ProductCard';
import useGetAllCloths from '@/hooks/useGetAllCloths';

export default function MainDashboard() {
  const allCloths = useGetAllCloths();
  const [showAll, setShowAll] = useState(false); // Track whether to show all products

  const saleEndTime = new Date();
  saleEndTime.setHours(saleEndTime.getHours() + 24);

  const displayedProducts = showAll ? allCloths : allCloths.slice(0, 4);

  return (
    <div className="w-full">
      {/* Trust Badges */}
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

      {/* Featured Products */}
      <section className="py-16">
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
                className="inline-flex items-center gap-2 bg-[#1A365D] text-white px-6 py-3 rounded-md font-medium hover:bg-[#142C4E] transition-colors"
              >
                <span>{showAll ? 'Show Less' : 'View All Products'}</span>
                <ArrowRightIcon size={16} />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
