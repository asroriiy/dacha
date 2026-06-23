import { Phone } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white px-4 py-3 flex items-center justify-between sticky top-0 z-40 shadow-sm">
      <div className="flex items-center gap-1">
        <div className="w-7 h-7 bg-green-600 rounded-md flex items-center justify-center">
          <span className="text-white text-xs font-bold">D</span>
        </div>
        <div>
          <div className="text-green-600 font-bold text-lg leading-tight">dacha.uz</div>
          <div className="text-gray-400 text-[9px] leading-tight">ijaradagi dachalar</div>
        </div>
      </div>
      <a
        href="tel:+998785551991"
        className="flex items-center gap-1.5 bg-green-50 border border-green-200 rounded-full px-3 py-1.5"
      >
        <Phone size={12} className="text-green-600" />
        <span className="text-green-700 text-xs font-medium">+998 78 555 19 91</span>
      </a>
    </header>
  );
}
