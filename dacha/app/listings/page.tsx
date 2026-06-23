"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, SlidersHorizontal, Map, X } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import ListingCard from "@/components/ListingCard";
import { dachas, categories } from "@/lib/data";

function ActiveFilters({
  params,
  onClear,
}: {
  params: URLSearchParams;
  onClear: (key: string) => void;
}) {
  const chips: { key: string; label: string }[] = [];
  const regionId = params.get("region");
  if (regionId) {
    const cat = categories.find(
      (c) => c.id === regionId || c.name.toLowerCase() === regionId.toLowerCase()
    );
    chips.push({ key: "region", label: cat?.name ?? regionId });
  }
  if (params.get("checkin")) chips.push({ key: "checkin", label: `Kirish: ${params.get("checkin")}` });
  if (params.get("checkout")) chips.push({ key: "checkout", label: `Chiqish: ${params.get("checkout")}` });
  if (params.get("guests")) chips.push({ key: "guests", label: `${params.get("guests")} kishi` });
  if (params.get("minPrice")) chips.push({ key: "minPrice", label: `Min: ${Number(params.get("minPrice")).toLocaleString()}` });
  if (params.get("maxPrice")) chips.push({ key: "maxPrice", label: `Max: ${Number(params.get("maxPrice")).toLocaleString()}` });
  if (params.get("guestType")) chips.push({ key: "guestType", label: params.get("guestType")! });

  if (!chips.length) return null;
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide px-4 pb-3">
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="flex items-center gap-1 shrink-0 bg-green-50 text-green-700 border border-green-200 text-xs px-3 py-1.5 rounded-full font-medium"
        >
          {chip.label}
          <button onClick={() => onClear(chip.key)}>
            <X size={10} />
          </button>
        </span>
      ))}
    </div>
  );
}

function ListingsContent() {
  const searchParams = useSearchParams();
  const [sort, setSort] = useState("popular");
  const [params, setParams] = useState(() => new URLSearchParams(searchParams.toString()));

  const clearParam = (key: string) => {
    const next = new URLSearchParams(params.toString());
    next.delete(key);
    setParams(next);
  };

  const type = params.get("type");
  const regionParam = params.get("region");
  const minPrice = params.get("minPrice") ? Number(params.get("minPrice")) : null;
  const maxPrice = params.get("maxPrice") ? Number(params.get("maxPrice")) : null;
  const guests = params.get("guests") ? Number(params.get("guests")) : null;

  let filtered = type === "discounted" ? dachas.filter((d) => d.discount) : [...dachas];

  if (regionParam) {
    filtered = filtered.filter(
      (d) =>
        d.region === regionParam.toLowerCase() ||
        d.location.toLowerCase().includes(regionParam.toLowerCase())
    );
  }
  if (minPrice !== null) filtered = filtered.filter((d) => d.price >= minPrice);
  if (maxPrice !== null) filtered = filtered.filter((d) => d.price <= maxPrice);
  if (guests !== null) filtered = filtered.filter((d) => d.capacity >= guests);

  const sorted = filtered.sort((a, b) => {
    if (sort === "popular") return b.rating - a.rating;
    if (sort === "price_asc") return a.price - b.price;
    if (sort === "price_desc") return b.price - a.price;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-3 px-4 py-3">
          <Link href="/">
            <ArrowLeft size={22} className="text-gray-700" />
          </Link>
          <h1 className="font-bold text-gray-800 text-base flex-1">
            {type === "discounted" ? "Chegirmali dachalar" : "Barcha dachalar"}
          </h1>
          <Link href="/map">
            <div className="flex items-center gap-1 border border-gray-200 rounded-lg px-2.5 py-1.5">
              <Map size={14} className="text-green-600" />
              <span className="text-xs text-gray-600 font-medium">Xarita</span>
            </div>
          </Link>
          <Link href="/filter">
            <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center">
              <SlidersHorizontal size={15} className="text-white" />
            </div>
          </Link>
        </div>

        {/* Sort */}
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto scrollbar-hide">
          {[
            { key: "popular", label: "⭐ Mashhur" },
            { key: "price_asc", label: "💰 Arzon" },
            { key: "price_desc", label: "💎 Qimmat" },
          ].map((s) => (
            <button
              key={s.key}
              onClick={() => setSort(s.key)}
              className={`shrink-0 text-xs px-4 py-1.5 rounded-full border transition-all font-medium ${
                sort === s.key
                  ? "bg-green-600 text-white border-green-600"
                  : "bg-white text-gray-600 border-gray-200"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Active filter chips */}
        <ActiveFilters params={params} onClear={clearParam} />
      </div>

      {/* Count */}
      <div className="px-4 py-2 text-xs text-gray-500">
        <span className="font-semibold text-gray-800">{sorted.length}</span> ta dacha topildi
      </div>

      {/* Grid */}
      {sorted.length > 0 ? (
        <div className="px-4 grid grid-cols-2 gap-3">
          {sorted.map((dacha) => (
            <ListingCard key={dacha.id} dacha={dacha} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <div className="text-5xl mb-3">🔍</div>
          <p className="text-sm font-medium text-gray-500">Hech narsa topilmadi</p>
          <p className="text-xs mt-1">Filtrlarni o&apos;zgartirib ko&apos;ring</p>
          <Link
            href="/listings"
            className="mt-4 text-green-600 text-sm font-semibold border border-green-300 px-4 py-2 rounded-xl"
          >
            Filtrlarni tozalash
          </Link>
        </div>
      )}
    </div>
  );
}

export default function ListingsPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-gray-400 text-sm">Yuklanmoqda...</div>
          </div>
        }
      >
        <ListingsContent />
      </Suspense>
      <BottomNav />
    </>
  );
}
