"use client";

import { useState } from "react";
import { X, Calendar, Users, Minus, Plus, CheckCircle } from "lucide-react";
import { Dacha, formatPrice } from "@/lib/data";
import { useToast } from "@/lib/toast";

type Props = {
  dacha: Dacha;
  onClose: () => void;
};

export default function BookingModal({ dacha, onClose }: Props) {
  const { show } = useToast();
  const [step, setStep] = useState<"form" | "confirm" | "done">("form");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const nights = (() => {
    if (!checkin || !checkout) return 0;
    const diff = new Date(checkout).getTime() - new Date(checkin).getTime();
    return Math.max(0, Math.floor(diff / 86400000));
  })();

  const total = nights * dacha.price;
  const serviceFee = Math.round(total * 0.05);
  const grandTotal = total + serviceFee;

  const canSubmit = checkin && checkout && nights > 0;

  const handleBook = () => {
    if (step === "form") {
      if (!canSubmit) return;
      setStep("confirm");
    } else if (step === "confirm") {
      setStep("done");
      setTimeout(() => {
        onClose();
        show("Bron muvaffaqiyatli amalga oshirildi! 🎉");
      }, 1500);
    }
  };

  if (step === "done") {
    return (
      <div className="fixed inset-0 z-[1500] flex items-end justify-center">
        <div className="absolute inset-0 bg-black/40" onClick={onClose} />
        <div className="relative bg-white rounded-t-3xl w-full max-w-[480px] p-8 flex flex-col items-center text-center">
          <CheckCircle size={56} className="text-green-500 mb-3" />
          <h2 className="text-xl font-bold text-gray-800">Bron tasdiqlandi!</h2>
          <p className="text-gray-500 text-sm mt-2">
            {dacha.name} — {nights} kecha
          </p>
          <p className="text-green-600 font-bold text-lg mt-1">{formatPrice(grandTotal)}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[1500] flex items-end justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-t-3xl w-full max-w-[480px] max-h-[90vh] overflow-y-auto">
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-gray-200 rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <h2 className="font-bold text-gray-800 text-base">
            {step === "form" ? "Bronlash" : "Tasdiqlash"}
          </h2>
          <button onClick={onClose}>
            <X size={22} className="text-gray-500" />
          </button>
        </div>

        {step === "form" ? (
          <div className="px-4 py-4 space-y-4">
            {/* Dacha info */}
            <div className="flex gap-3 bg-gray-50 rounded-2xl p-3">
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-800 text-sm truncate">{dacha.name}</p>
                <p className="text-gray-500 text-xs">{dacha.location}</p>
                <p className="text-green-600 font-bold text-sm mt-0.5">
                  {formatPrice(dacha.price)} / kecha
                </p>
              </div>
            </div>

            {/* Dates */}
            <div>
              <div className="flex items-center gap-2 mb-2">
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

            {/* Guests */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Users size={14} className="text-green-600" />
                <span className="text-sm font-semibold text-gray-700">Mehmonlar</span>
                <span className="text-xs text-gray-400 ml-auto">
                  Max: {dacha.capacity} kishi
                </span>
              </div>

              {[
                { label: "Kattalar", sub: "18+", val: adults, set: setAdults, min: 1 },
                { label: "Bolalar", sub: "2–17", val: children, set: setChildren, min: 0 },
              ].map(({ label, sub, val, set, min }) => (
                <div key={label} className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-sm font-medium text-gray-800">{label}</div>
                    <div className="text-xs text-gray-400">{sub}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => set(Math.max(min, val - 1))}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center"
                    >
                      <Minus size={14} className="text-gray-600" />
                    </button>
                    <span className="text-base font-bold text-gray-800 w-5 text-center">
                      {val}
                    </span>
                    <button
                      onClick={() => {
                        if (adults + children < dacha.capacity) set(val + 1);
                      }}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center"
                    >
                      <Plus size={14} className="text-gray-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Price breakdown */}
            {nights > 0 && (
              <div className="bg-gray-50 rounded-2xl p-3 space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>
                    {formatPrice(dacha.price)} × {nights} kecha
                  </span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Xizmat haqi (5%)</span>
                  <span>{formatPrice(serviceFee)}</span>
                </div>
                <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-800">
                  <span>Jami</span>
                  <span className="text-green-600">{formatPrice(grandTotal)}</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Confirm step */
          <div className="px-4 py-4 space-y-3">
            <p className="text-gray-500 text-sm">Quyidagi ma&apos;lumotlarni tasdiqlang:</p>
            {[
              { label: "Dacha", value: dacha.name },
              { label: "Joylashuv", value: dacha.location },
              {
                label: "Kirish",
                value: new Date(checkin).toLocaleDateString("uz-UZ", {
                  day: "numeric", month: "long", year: "numeric",
                }),
              },
              {
                label: "Chiqish",
                value: new Date(checkout).toLocaleDateString("uz-UZ", {
                  day: "numeric", month: "long", year: "numeric",
                }),
              },
              { label: "Tunlar", value: `${nights} kecha` },
              { label: "Mehmonlar", value: `${adults + children} kishi` },
              { label: "Jami to'lov", value: formatPrice(grandTotal) },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex justify-between py-2 border-b border-gray-100 last:border-0"
              >
                <span className="text-sm text-gray-500">{label}</span>
                <span className="text-sm font-semibold text-gray-800">{value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Action button */}
        <div className="px-4 pb-6 pt-2">
          <button
            onClick={handleBook}
            disabled={step === "form" && !canSubmit}
            className={`w-full py-4 rounded-2xl font-bold text-white text-base transition-all ${
              step === "form" && !canSubmit
                ? "bg-gray-200 text-gray-400"
                : "bg-green-600 active:bg-green-700"
            }`}
          >
            {step === "form"
              ? nights > 0
                ? `${formatPrice(grandTotal)} — Davom etish`
                : "Sanani tanlang"
              : "Tasdiqlash va Bronlash"}
          </button>
          {step === "confirm" && (
            <button
              onClick={() => setStep("form")}
              className="w-full mt-2 py-3 text-sm text-gray-500 font-medium"
            >
              Orqaga
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
