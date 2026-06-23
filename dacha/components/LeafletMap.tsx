"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { dachas, formatPrice, Dacha } from "@/lib/data";

// Fix default marker icons
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function CloseOnMapClick({ onClose }: { onClose: () => void }) {
  useMapEvents({ click: () => onClose() });
  return null;
}

export default function LeafletMap() {
  const [selected, setSelected] = useState<Dacha | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={[41.52, 70.02]}
        zoom={10}
        style={{ height: "100%", width: "100%" }}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <CloseOnMapClick onClose={() => setSelected(null)} />
        {dachas.map((dacha) => (
          <Marker
            key={dacha.id}
            position={[dacha.lat, dacha.lng]}
            icon={icon}
            eventHandlers={{ click: () => setSelected(dacha) }}
          />
        ))}
      </MapContainer>

      {/* Popup card */}
      {selected && (
        <div className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl shadow-2xl p-4 z-[1000]">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-800 truncate">{selected.name}</h3>
              <p className="text-gray-500 text-sm mt-0.5">{selected.location}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="bg-green-600 text-white text-sm font-bold px-3 py-1 rounded-full whitespace-nowrap">
                {formatPrice(selected.price)}
              </span>
              <button
                onClick={() => setSelected(null)}
                className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <X size={14} className="text-gray-600" />
              </button>
            </div>
          </div>
          <Link
            href={`/listings/${selected.id}`}
            className="mt-3 w-full bg-green-600 text-white text-sm font-bold py-3 rounded-xl flex items-center justify-center active:bg-green-700"
          >
            Ko&apos;rish
          </Link>
        </div>
      )}
    </div>
  );
}
