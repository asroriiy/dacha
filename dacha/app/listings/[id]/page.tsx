"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft, Heart, Share2, Star, Users, BedDouble,
  Wifi, Car, Flame, Wind, Waves, MapPin,
} from "lucide-react";
import BottomNav from "@/components/BottomNav";
import BookingModal from "@/components/BookingModal";
import { dachas, formatPrice } from "@/lib/data";
import { useFavorites } from "@/lib/favorites";
import { useToast } from "@/lib/toast";

const amenityMap: Record<string, { icon: React.ReactNode; label: string }> = {
  pool:    { icon: <Waves size={18} />,  label: "Basseyn" },
  wifi:    { icon: <Wifi size={18} />,   label: "Wi-Fi" },
  parking: { icon: <Car size={18} />,    label: "Parking" },
  bbq:     { icon: <Flame size={18} />,  label: "Mangal" },
  ac:      { icon: <Wind size={18} />,   label: "Konditsioner" },
  sauna:   { icon: <span className="text-lg">🧖</span>, label: "Sauna" },
  gym:     { icon: <span className="text-lg">💪</span>, label: "Fitness" },
};

export default function DachaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const dacha = dachas.find((d) => d.id === Number(id));
  const [currentImage, setCurrentImage] = useState(0);
  const [showBooking, setShowBooking] = useState(false);
  const { isFav, toggle } = useFavorites();
  const { show } = useToast();

  if (!dacha) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3">
        <div className="text-5xl">🏡</div>
        <p className="text-gray-500 text-sm">Dacha topilmadi</p>
        <Link href="/listings" className="text-green-600 text-sm font-semibold">
          ← Orqaga
        </Link>
      </div>
    );
  }

  const handleFav = () => {
    toggle(dacha.id);
    show(isFav(dacha.id) ? "Sevimlilardan olib tashlandi" : "Sevimlilarga qo'shildi ❤️");
  };

  const handleShare = async () => {
    try {
      await navigator.share({ title: dacha.name, text: `${dacha.name} — ${formatPrice(dacha.price)}` });
    } catch {
      show("Havola nusxalandi", "info");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Gallery */}
      <div className="relative bg-gray-200" style={{ height: 280 }}>
        <Image
          src={dacha.images[currentImage]}
          alt={dacha.name}
          fill
          className="object-cover"
          unoptimized
          priority
        />

        {/* Controls */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4">
          <Link href="/listings">
            <div className="w-9 h-9 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow">
              <ArrowLeft size={18} className="text-gray-700" />
            </div>
          </Link>
          <div className="flex gap-2">
            <button
              onClick={handleShare}
              className="w-9 h-9 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow"
            >
              <Share2 size={16} className="text-gray-700" />
            </button>
            <button
              onClick={handleFav}
              className="w-9 h-9 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow"
            >
              <Heart
                size={16}
                className={isFav(dacha.id) ? "fill-red-500 text-red-500" : "text-gray-700"}
              />
            </button>
          </div>
        </div>

        {/* Image thumbnails strip */}
        {dacha.images.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {dacha.images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentImage(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === currentImage ? "w-5 bg-white" : "w-1.5 bg-white/60"
                }`}
              />
            ))}
          </div>
        )}

        {dacha.discount && (
          <span className="absolute top-14 left-4 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            -{dacha.discount}% chegirma
          </span>
        )}
      </div>

      <div className="px-4 space-y-3 mt-3">
        {/* Title card */}
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h1 className="text-lg font-bold text-gray-800">{dacha.name}</h1>
              <div className="flex items-center gap-1 mt-1 text-gray-500 text-sm">
                <MapPin size={13} className="text-green-600 shrink-0" />
                <span>{dacha.location}, O&apos;zbekiston</span>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-1.5 rounded-xl shrink-0">
              <Star size={13} className="fill-amber-400 text-amber-400" />
              <span className="font-bold text-sm text-gray-800">{dacha.rating}</span>
              <span className="text-gray-400 text-xs">({dacha.reviews})</span>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-1.5 text-gray-600 text-sm">
              <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                <Users size={15} className="text-green-600" />
              </div>
              <div>
                <div className="text-xs text-gray-400">Sig&apos;im</div>
                <div className="font-semibold text-xs">{dacha.capacity} kishi</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-gray-600 text-sm">
              <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                <BedDouble size={15} className="text-green-600" />
              </div>
              <div>
                <div className="text-xs text-gray-400">Xonalar</div>
                <div className="font-semibold text-xs">{dacha.rooms} xona</div>
              </div>
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="bg-white rounded-2xl p-4">
          <h2 className="font-bold text-gray-800 mb-3 text-sm">Qulayliklar</h2>
          <div className="grid grid-cols-4 gap-3">
            {dacha.amenities.map((key) => {
              const a = amenityMap[key];
              if (!a) return null;
              return (
                <div key={key} className="flex flex-col items-center gap-1.5">
                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                    {a.icon}
                  </div>
                  <span className="text-[10px] text-gray-500 text-center leading-tight">{a.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Map link */}
        <div className="bg-white rounded-2xl p-4">
          <h2 className="font-bold text-gray-800 mb-2 text-sm">Joylashuv</h2>
          <div className="flex items-center justify-between">
            <p className="text-gray-500 text-sm">{dacha.location}, O&apos;zbekiston</p>
            <Link
              href="/map"
              className="flex items-center gap-1 text-green-600 text-sm font-semibold bg-green-50 px-3 py-1.5 rounded-xl"
            >
              <MapPin size={13} />
              Xarita
            </Link>
          </div>
        </div>

        {dacha.lastBooked && (
          <p className="text-center text-xs text-gray-400">
            Oxirgi bron: {dacha.lastBooked}
          </p>
        )}
      </div>

      {/* Fixed bottom — price + book */}
      <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-120 bg-white border-t border-gray-100 px-4 py-3 flex items-center justify-between z-40 shadow-lg">
        <div>
          {dacha.originalPrice && (
            <div className="text-gray-400 text-xs line-through">{formatPrice(dacha.originalPrice)}</div>
          )}
          <div className="text-gray-900 font-bold text-lg leading-tight">{formatPrice(dacha.price)}</div>
          <div className="text-gray-400 text-xs">1 kecha uchun</div>
        </div>
        <button
          onClick={() => setShowBooking(true)}
          className="bg-green-600 text-white font-bold px-8 py-3.5 rounded-2xl text-sm active:bg-green-700 shadow-md"
        >
          Bronlash
        </button>
      </div>

      <BottomNav />

      {showBooking && (
        <BookingModal dacha={dacha} onClose={() => setShowBooking(false)} />
      )}
    </div>
  );
}
