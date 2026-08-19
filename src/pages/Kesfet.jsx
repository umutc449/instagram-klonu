import { Heart, MessageCircle } from "lucide-react";
import { KESFET } from "../data/mock";
import { sayi } from "../utils/helpers";

export default function Kesfet() {
  return (
    <div className="pt-4 px-1 sm:px-0">
      <div className="grid grid-cols-3 gap-1 sm:gap-2">
        {KESFET.map((k) => (
          <button
            key={k.id}
            className={`relative aspect-square ${k.bg} flex items-center justify-center group`}
          >
            <span className="text-4xl sm:text-5xl">{k.emoji}</span>
            <span className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-5 text-white font-semibold text-sm">
              <span className="flex items-center gap-1.5">
                <Heart size={18} fill="currentColor" /> {sayi(k.begeni)}
              </span>
              <span className="flex items-center gap-1.5">
                <MessageCircle size={18} fill="currentColor" /> {k.yorum}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
