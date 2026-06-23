"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, X } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import ListingCard from "@/components/ListingCard";
import { dachas } from "@/lib/data";

const recent = ["Chorvoq", "Chimgan", "Oqtosh"];

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const results = query.trim().length > 0
    ? dachas.filter(
        (d) =>
          d.name.toLowerCase().includes(query.toLowerCase()) ||
          d.location.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Search header */}
      <div className="bg-white sticky top-0 z-40 shadow-sm px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/">
            <ArrowLeft size={22} className="text-gray-700" />
          </Link>
          <div className="flex-1 flex items-center bg-gray-100 rounded-xl px-3 py-2 gap-2">
            <Search size={16} className="text-gray-400 shrink-0" />
            <input
              autoFocus
              type="text"
              placeholder="Dacha nomi yoki joy..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder-gray-400"
            />
            {query && (
              <button onClick={() => setQuery("")}>
                <X size={15} className="text-gray-400" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        {query.trim() === "" ? (
          /* Recent searches */
          <div>
            <h2 className="text-sm font-bold text-gray-700 mb-3">So'nggi qidiruvlar</h2>
            <div className="flex flex-wrap gap-2">
              {recent.map((r) => (
                <button
                  key={r}
                  onClick={() => setQuery(r)}
                  className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-3 py-1.5 text-sm text-gray-600"
                >
                  <Search size={12} className="text-gray-400" />
                  {r}
                </button>
              ))}
            </div>

            <h2 className="text-sm font-bold text-gray-700 mt-5 mb-3">Mashhur joylar</h2>
            <div className="grid grid-cols-2 gap-3">
              {["🏔️ Chorvoq", "⛷️ Chimgan", "🌊 Oqtosh", "🌿 Parkent"].map((place) => (
                <button
                  key={place}
                  onClick={() => setQuery(place.slice(3))}
                  className="bg-white rounded-2xl p-4 text-left shadow-sm border border-gray-100"
                >
                  <div className="text-2xl mb-1">{place[0]}</div>
                  <div className="text-sm font-semibold text-gray-700">{place.slice(3)}</div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    {dachas.filter((d) => d.location.toLowerCase().includes(place.slice(3).toLowerCase())).length} dacha
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : results.length > 0 ? (
          /* Results */
          <div>
            <p className="text-xs text-gray-500 mb-3">{results.length} ta natija topildi</p>
            <div className="grid grid-cols-2 gap-3">
              {results.map((d) => (
                <ListingCard key={d.id} dacha={d} />
              ))}
            </div>
          </div>
        ) : (
          /* No results */
          <div className="text-center py-16 text-gray-400">
            <div className="text-5xl mb-3">🔍</div>
            <p className="text-sm">"{query}" bo'yicha hech narsa topilmadi</p>
            <button
              onClick={() => setQuery("")}
              className="mt-3 text-green-600 text-sm font-medium"
            >
              Qidiruvni tozalash
            </button>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
