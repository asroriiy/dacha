"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BottomNav from "@/components/BottomNav";

const LeafletMap = dynamic(() => import("@/components/LeafletMap"), { ssr: false });

export default function MapPage() {
  return (
    <div className="flex flex-col" style={{ height: "100dvh" }}>
      <div className="bg-white shrink-0 z-40 shadow-sm flex items-center gap-3 px-4 py-3">
        <Link href="/listings">
          <ArrowLeft size={22} className="text-gray-700" />
        </Link>
        <h1 className="font-bold text-gray-800 text-base">Xaritadagi joylashuv</h1>
      </div>

      <div className="flex-1 relative overflow-hidden" style={{ paddingBottom: "64px" }}>
        <div className="absolute inset-0">
          <LeafletMap />
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
