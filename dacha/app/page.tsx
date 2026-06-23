"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import ListingCardHorizontal from "@/components/ListingCardHorizontal";
import ListingCard from "@/components/ListingCard";
import { dachas, categories } from "@/lib/data";

const discounted = dachas.filter((d) => d.discount);
const popular = [...dachas].sort((a, b) => b.rating - a.rating).slice(0, 6);

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const router = useRouter();

  const filtered =
    activeCategory === "all"
      ? popular
      : dachas.filter((d) => d.region === activeCategory).slice(0, 6);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header />

      {/* Search bar */}
      <div className="bg-white px-4 pb-3 shadow-sm">
        <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-4 py-3">
          <button
            onClick={() => router.push("/search")}
            className="flex items-center gap-2 flex-1 text-left"
          >
            <Search size={16} className="text-gray-400 shrink-0" />
            <div>
              <div className="text-gray-800 text-sm font-medium">Dacha izlash</div>
              <div className="text-gray-400 text-xs">Kirish · Chiqish · Mehmonlar turi</div>
            </div>
          </button>
          <Link href="/filter">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <SlidersHorizontal size={14} className="text-white" />
            </div>
          </Link>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white border-t border-gray-100 mt-0.5">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide px-4 py-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="flex flex-col items-center gap-1 shrink-0"
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl transition-all ${
                  activeCategory === cat.id
                    ? "ring-2 ring-green-600 ring-offset-1 bg-green-50"
                    : "bg-gray-100"
                }`}
              >
                {cat.image}
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap ${
                  activeCategory === cat.id ? "text-green-600" : "text-gray-500"
                }`}
              >
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 space-y-5">
        {/* Chegirmali dachalar */}
        {discounted.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-gray-800">Chegirmali dachalar</h2>
              <Link
                href="/listings?type=discounted"
                className="flex items-center gap-0.5 bg-green-600 text-white text-xs font-medium px-3 py-1.5 rounded-full"
              >
                Hammasi <ChevronRight size={11} />
              </Link>
            </div>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-4 px-4 pb-1">
              {discounted.map((dacha) => (
                <ListingCardHorizontal key={dacha.id} dacha={dacha} />
              ))}
            </div>
          </section>
        )}

        {/* Mashhur / Filtered dachalar */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-gray-800">
              {activeCategory === "all"
                ? "Mashhur dachalar"
                : `${categories.find((c) => c.id === activeCategory)?.name} dachalar`}
            </h2>
            <Link
              href="/listings"
              className="flex items-center gap-0.5 bg-green-600 text-white text-xs font-medium px-3 py-1.5 rounded-full"
            >
              Hammasi <ChevronRight size={11} />
            </Link>
          </div>
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {filtered.map((dacha) => (
                <ListingCard key={dacha.id} dacha={dacha} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-gray-400">
              <div className="text-4xl mb-2">🏡</div>
              <p className="text-sm">Bu yo'nalishda dachalar topilmadi</p>
            </div>
          )}
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
