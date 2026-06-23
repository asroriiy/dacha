"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search, Calendar, Users, ChevronDown, Minus, Plus, MapPin } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { categories } from "@/lib/data";

export default function FilterPage() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guestType, setGuestType] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [showDest, setShowDest] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (destination) params.set("region", destination.toLowerCase());
    if (checkin) params.set("checkin", checkin);
    if (checkout) params.set("checkout", checkout);
    if (guestType) params.set("guestType", guestType);
    if (adults + children > 1) params.set("guests", String(adults + children));
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    router.push(`/listings?${params.toString()}`);
  };

  const resetAll = () => {
    setDestination(""); setCheckin(""); setCheckout("");
    setGuestType(""); setAdults(1); setChildren(0);
    setMinPrice(""); setMaxPrice("");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-28">
      {/* Header */}
      <div className="bg-white sticky top-0 z-40 shadow-sm flex items-center justify-between px-4 py-3">
        <button onClick={() => router.back()}>
          <ArrowLeft size={22} className="text-gray-700" />
        </button>
        <h1 className="font-bold text-gray-800 text-base">Filtr</h1>
        <button onClick={resetAll} className="text-green-600 text-sm font-medium">
          Tozalash
        </button>
      </div>

      <div className="px-4 py-4 space-y-3">
        {/* Destination */}
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <MapPin size={14} className="text-green-600" />
            <span className="text-sm font-semibold text-gray-700">Qayerga bormoqchisiz</span>
          </div>
          <button
            onClick={() => setShowDest(!showDest)}
            className="w-full flex items-center justify-between"
          >
            <span className={`text-sm font-semibold ${destination ? "text-gray-800" : "text-gray-400"}`}>
              {destination || "Tanlang"}
            </span>
            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform ${showDest ? "rotate-180" : ""}`}
            />
          </button>

          {showDest && (
            <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-3 gap-2">
              {categories.filter((c) => c.id !== "all").map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setDestination(cat.name);
                    setShowDest(false);
                  }}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all ${
                    destination === cat.name
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <span className="text-2xl">{cat.image}</span>
                  <span className="text-xs text-gray-600">{cat.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dates */}
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <Calendar size={14} className="text-green-600" />
            <span className="text-sm font-semibold text-gray-700">Sanalar</span>
          </div>
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs text-gray-400 block mb-1">Kirish</label>
              <input
                type="date"
                value={checkin}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setCheckin(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-green-500 text-gray-800"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-400 block mb-1">Chiqish</label>
              <input
                type="date"
                value={checkout}
                min={checkin || new Date().toISOString().split("T")[0]}
                onChange={(e) => setCheckout(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-green-500 text-gray-800"
              />
            </div>
          </div>
        </div>

        {/* Price range */}
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-semibold text-gray-700">Narx oralig&apos;i (so&apos;m)</span>
          </div>
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs text-gray-400 block mb-1">Minimum</label>
              <input
                type="number"
                placeholder="500 000"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-green-500 text-gray-800"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-400 block mb-1">Maximum</label>
              <input
                type="number"
                placeholder="5 000 000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-green-500 text-gray-800"
              />
            </div>
          </div>
        </div>

        {/* Guest type */}
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <Users size={14} className="text-green-600" />
            <span className="text-sm font-semibold text-gray-700">Mehmonlar turi</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {["Oila", "Do'stlar", "Juftliklar", "Korporativ"].map((type) => (
              <button
                key={type}
                onClick={() => setGuestType(guestType === type ? "" : type)}
                className={`text-sm px-4 py-2 rounded-xl border transition-all ${
                  guestType === type
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white text-gray-600 border-gray-200"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Guest count */}
        <div className="bg-white rounded-2xl p-4 space-y-4">
          <h3 className="font-bold text-gray-800 text-sm">Mehmonlar soni</h3>

          {[
            { label: "Kattalar", sub: "yoshi 18+", val: adults, set: setAdults, min: 1 },
            { label: "Bolalar", sub: "Yosh 2–17", val: children, set: setChildren, min: 0 },
          ].map(({ label, sub, val, set, min }) => (
            <div key={label} className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-gray-800">{label}</div>
                <div className="text-xs text-gray-400">{sub}</div>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => set(Math.max(min, val - 1))}
                  className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center active:bg-gray-50"
                >
                  <Minus size={14} className="text-gray-600" />
                </button>
                <span className="text-base font-bold text-gray-800 w-5 text-center">{val}</span>
                <button
                  onClick={() => set(val + 1)}
                  className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center active:bg-gray-50"
                >
                  <Plus size={14} className="text-gray-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Search button */}
      <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-120 px-4 z-40 pb-2">
        <button
          onClick={handleSearch}
          className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg active:bg-green-700 text-base"
        >
          <Search size={18} />
          Qidirish
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
