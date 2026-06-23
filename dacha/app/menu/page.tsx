"use client";

import Link from "next/link";
import {
  ChevronRight, User, Heart, Settings,
  Phone, Star, HelpCircle, LogIn, MapPin,
} from "lucide-react";
import BottomNav from "@/components/BottomNav";
import Header from "@/components/Header";
import { useFavorites } from "@/lib/favorites";
import { dachas } from "@/lib/data";
import ListingCard from "@/components/ListingCard";
import { useState } from "react";

const menuItems = [
  { icon: LogIn,       label: "Kirish / Ro'yxatdan o'tish", href: "#",                   color: "text-green-600" },
  { icon: Settings,    label: "Sozlamalar",                  href: "#",                   color: "text-gray-500"  },
  { icon: MapPin,      label: "Joylashuvlarim",              href: "/map",                color: "text-blue-500"  },
  { icon: Phone,       label: "Biz bilan bog'lanish",        href: "tel:+998785551991",   color: "text-teal-500"  },
  { icon: Star,        label: "Ilovani baholang",            href: "#",                   color: "text-amber-500" },
  { icon: HelpCircle,  label: "Yordam markazi",              href: "#",                   color: "text-purple-500"},
];

export default function MenuPage() {
  const { favorites } = useFavorites();
  const [tab, setTab] = useState<"menu" | "favs">("menu");

  const favDachas = dachas.filter((d) => favorites.includes(d.id));

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header />

      {/* Profile card */}
      <div className="mx-4 mt-4 bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm">
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center shrink-0">
          <User size={28} className="text-green-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-bold text-gray-800">Mehmon</h2>
          <p className="text-gray-400 text-sm">Kirish uchun bosing</p>
        </div>
        <ChevronRight size={18} className="text-gray-300" />
      </div>

      {/* Tabs */}
      <div className="mx-4 mt-4 flex bg-gray-100 rounded-2xl p-1">
        <button
          onClick={() => setTab("menu")}
          className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${
            tab === "menu" ? "bg-white text-gray-800 shadow-sm" : "text-gray-400"
          }`}
        >
          Menyu
        </button>
        <button
          onClick={() => setTab("favs")}
          className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
            tab === "favs" ? "bg-white text-gray-800 shadow-sm" : "text-gray-400"
          }`}
        >
          <Heart size={13} className={tab === "favs" ? "fill-red-500 text-red-500" : ""} />
          Sevimlilar
          {favorites.length > 0 && (
            <span className="bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {favorites.length}
            </span>
          )}
        </button>
      </div>

      {tab === "menu" ? (
        <>
          {/* Menu items */}
          <div className="mx-4 mt-3 bg-white rounded-2xl shadow-sm overflow-hidden">
            {menuItems.map(({ icon: Icon, label, href, color }, i) => (
              <Link
                key={label}
                href={href}
                className={`flex items-center gap-3 px-4 py-3.5 ${
                  i < menuItems.length - 1 ? "border-b border-gray-100" : ""
                }`}
              >
                <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center">
                  <Icon size={17} className={color} />
                </div>
                <span className="flex-1 text-gray-700 text-sm font-medium">{label}</span>
                <ChevronRight size={15} className="text-gray-300" />
              </Link>
            ))}
          </div>

          <p className="text-center text-xs text-gray-300 mt-6">Dacha.uz v1.0.0</p>
        </>
      ) : (
        /* Favorites */
        <div className="px-4 mt-3">
          {favDachas.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {favDachas.map((d) => (
                <ListingCard key={d.id} dacha={d} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <Heart size={48} className="mb-3 text-gray-200" />
              <p className="text-sm font-medium text-gray-500">Sevimlilar ro&apos;yxati bo&apos;sh</p>
              <p className="text-xs mt-1 text-center">
                Dacha kartochkasidagi ❤️ tugmasini bosing
              </p>
              <Link
                href="/listings"
                className="mt-4 bg-green-600 text-white text-sm font-semibold px-6 py-2.5 rounded-2xl"
              >
                Dachalarni ko&apos;rish
              </Link>
            </div>
          )}
        </div>
      )}

      <BottomNav />
    </div>
  );
}
