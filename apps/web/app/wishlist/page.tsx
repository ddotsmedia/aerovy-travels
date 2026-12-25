"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    // Load from localStorage
    const stored = localStorage.getItem("wishlist-items");
    if (stored) {
      setWishlist(JSON.parse(stored));
    }
  }, []);

  // Mock experiences for demo
  const mockExperiences = {
    "desert-safari": {
      title: "Desert Safari & BBQ",
      price: 350,
      rating: 4.8,
      image: "🏜️",
    },
    "ferrari-drive": {
      title: "Ferrari Experience",
      price: 1200,
      rating: 4.9,
      image: "🏎️",
    },
    "yacht-cruise": {
      title: "Private Yacht Cruise",
      price: 600,
      rating: 4.7,
      image: "🛥️",
    },
  };

  const wishlistItems = wishlist
    .filter((slug) => slug in mockExperiences)
    .map((slug) => ({
      slug,
      ...mockExperiences[slug as keyof typeof mockExperiences],
    }));

  const removeFromWishlist = (slug: string) => {
    const updated = wishlist.filter((s) => s !== slug);
    setWishlist(updated);
    localStorage.setItem("wishlist-items", JSON.stringify(updated));
  };

  if (wishlistItems.length === 0) {
    return (
      <main className="bg-ivory flex min-h-screen items-center justify-center">
        <div className="max-w-md text-center">
          <div className="mb-4 text-6xl">💔</div>
          <h1 className="page-band mb-2 rounded-xl px-5 py-3 text-3xl font-bold">
            Your Wishlist is Empty
          </h1>
          <p className="mb-8 text-gray-600">
            Start adding your favorite experiences to create the perfect trip.
          </p>
          <Link
            href="/experiences"
            className="bg-burgundy hover:bg-burgundy-700 inline-block rounded-lg px-6 py-3 font-medium text-white transition-colors"
          >
            Browse Experiences
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-ivory min-h-screen">
      <section className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h1 className="page-band mb-4 rounded-xl px-5 py-3 text-4xl font-bold md:text-5xl">
            My Wishlist
          </h1>
          <p className="mb-12 text-lg text-gray-600">
            {wishlistItems.length} experience{wishlistItems.length !== 1 ? "s" : ""} saved
          </p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {wishlistItems.map((item, idx) => (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="overflow-hidden rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-lg"
              >
                {/* Image placeholder */}
                <div className="bg-burgundy-100 flex h-48 items-center justify-center bg-gradient-to-br text-6xl">
                  {item.image}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="mb-2 text-lg font-bold text-gray-900">{item.title}</h3>

                  <div className="mb-4 flex items-center gap-2">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm text-gray-600">
                      {item.rating} ({Math.floor(Math.random() * 100) + 50} reviews)
                    </span>
                  </div>

                  <div className="mb-4">
                    <span className="text-2xl font-bold text-gray-900">AED {item.price}</span>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={`/experiences/${item.slug}`}
                      className="bg-burgundy hover:bg-burgundy-700 block flex-1 rounded px-4 py-2 text-center font-medium text-white transition-colors"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => removeFromWishlist(item.slug)}
                      className="flex-1 rounded border border-gray-300 px-4 py-2 font-medium transition-colors hover:bg-gray-50"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Save total */}
          <div className="border-champagne bg-ivory mt-12 rounded-lg border p-6 text-center">
            <p className="mb-2 text-gray-600">Estimated total for all experiences</p>
            <p className="text-burgundy mb-4 text-4xl font-bold">
              AED {wishlistItems.reduce((sum, item) => sum + item.price, 0)}
            </p>
            <Link
              href="/checkout"
              className="bg-burgundy hover:bg-burgundy-700 inline-block rounded-lg px-6 py-3 font-medium text-white transition-colors"
            >
              Book All Experiences
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
