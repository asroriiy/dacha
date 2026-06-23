"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, Users, BedDouble, Heart } from "lucide-react";
import { Dacha, formatPrice } from "@/lib/data";
import { useFavorites } from "@/lib/favorites";
import { useToast } from "@/lib/toast";

export default function ListingCard({ dacha }: { dacha: Dacha }) {
  const { isFav, toggle } = useFavorites();
  const { show } = useToast();

  const handleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    toggle(dacha.id);
    show(isFav(dacha.id) ? "Sevimlilardan olib tashlandi" : "Sevimlilarga qo'shildi ❤️");
  };

  return (
    <Link href={`/listings/${dacha.id}`}>
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform">
        <div className="relative h-36">
          <Image
            src={dacha.image}
            alt={dacha.name}
            fill
            className="object-cover"
            unoptimized
          />
          {dacha.discount && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              -{dacha.discount}%
            </span>
          )}
          <button
            onClick={handleFav}
            className="absolute top-2 right-2 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center shadow"
          >
            <Heart
              size={14}
              className={isFav(dacha.id) ? "fill-red-500 text-red-500" : "text-gray-400"}
            />
          </button>
          <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-1.5 left-2 text-white text-[10px] font-medium">
            {dacha.location}
          </div>
        </div>

        <div className="p-2.5">
          <h3 className="font-semibold text-gray-800 text-xs leading-tight line-clamp-1">
            {dacha.name}
          </h3>

          <div className="flex items-center gap-2 mt-1.5 text-gray-500 text-[10px]">
            <span className="flex items-center gap-0.5">
              <Users size={10} /> {dacha.capacity}
            </span>
            <span className="flex items-center gap-0.5">
              <BedDouble size={10} /> {dacha.rooms}
            </span>
            <span className="flex items-center gap-0.5 ml-auto">
              <Star size={10} className="fill-amber-400 text-amber-400" />
              {dacha.rating}
            </span>
          </div>

          <div className="mt-2 flex items-end justify-between">
            <div>
              {dacha.originalPrice && (
                <div className="text-gray-400 text-[10px] line-through">
                  {dacha.originalPrice.toLocaleString()}
                </div>
              )}
              <div className="text-gray-900 font-bold text-xs">{formatPrice(dacha.price)}</div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
