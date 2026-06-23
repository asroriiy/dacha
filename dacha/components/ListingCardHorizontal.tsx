"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, Users, BedDouble, Heart } from "lucide-react";
import { Dacha, formatPrice } from "@/lib/data";
import { useFavorites } from "@/lib/favorites";
import { useToast } from "@/lib/toast";

export default function ListingCardHorizontal({ dacha }: { dacha: Dacha }) {
  const { isFav, toggle } = useFavorites();
  const { show } = useToast();

  const handleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    toggle(dacha.id);
    show(isFav(dacha.id) ? "Sevimlilardan olib tashlandi" : "Sevimlilarga qo'shildi ❤️");
  };

  return (
    <Link href={`/listings/${dacha.id}`} className="block w-44 shrink-0">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform">
        <div className="relative h-28">
          <Image
            src={dacha.image}
            alt={dacha.name}
            fill
            className="object-cover"
            unoptimized
          />
          {dacha.discount && (
            <span className="absolute top-1.5 left-1.5 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              -{dacha.discount}%
            </span>
          )}
          <button
            onClick={handleFav}
            className="absolute top-1.5 right-1.5 w-6 h-6 bg-white/90 rounded-full flex items-center justify-center shadow"
          >
            <Heart
              size={11}
              className={isFav(dacha.id) ? "fill-red-500 text-red-500" : "text-gray-400"}
            />
          </button>
        </div>
        <div className="p-2">
          <h3 className="font-semibold text-gray-800 text-xs line-clamp-1">{dacha.name}</h3>
          <div className="flex items-center gap-1.5 mt-1 text-gray-500 text-[10px]">
            <span className="flex items-center gap-0.5"><Users size={10} />{dacha.capacity}</span>
            <span className="flex items-center gap-0.5"><BedDouble size={10} />{dacha.rooms}</span>
            <span className="flex items-center gap-0.5 ml-auto">
              <Star size={10} className="fill-amber-400 text-amber-400" />{dacha.rating}
            </span>
          </div>
          {dacha.originalPrice && (
            <div className="text-gray-400 text-[10px] line-through mt-0.5">
              {dacha.originalPrice.toLocaleString()}
            </div>
          )}
          <div className="text-gray-900 font-bold text-xs">{formatPrice(dacha.price)}</div>
        </div>
      </div>
    </Link>
  );
}
