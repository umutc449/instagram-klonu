import { Heart, MessageCircle, Send, Volume2 } from "lucide-react";
import { GRADIENTS } from "../constants";
import { sayi } from "../utils/helpers";
import Avatar from "../components/Avatar";

const REELS = [
  { emoji: "🎬", user: "deniz.trk", aciklama: "Sabah koşusu rotası" },
  { emoji: "🐕", user: "pati.dostlari", aciklama: "Yeni dostumuz sahiplendirildi 🐾" },
  { emoji: "🍳", user: "ayseninmutfagi", aciklama: "60 saniyede menemen" },
];

export default function Reels() {
  return (
    <div className="flex justify-center py-4">
      <div className="w-full max-w-[400px] space-y-4">
        {REELS.map((r, i) => (
          <div
            key={i}
            className={`relative aspect-[9/16] rounded-xl overflow-hidden bg-gradient-to-br ${GRADIENTS[i + 2]}`}
          >
            <span className="absolute inset-0 flex items-center justify-center text-7xl">{r.emoji}</span>
            <div className="absolute right-3 bottom-24 flex flex-col items-center gap-5 text-white">
              <span className="flex flex-col items-center text-xs">
                <Heart size={26} /> {sayi(1200 + i * 940)}
              </span>
              <span className="flex flex-col items-center text-xs">
                <MessageCircle size={26} /> {84 + i * 12}
              </span>
              <span className="flex flex-col items-center text-xs">
                <Send size={26} />
              </span>
              <Volume2 size={22} />
            </div>
            <div className="absolute left-3 bottom-6 right-16 text-white">
              <div className="flex items-center gap-2 mb-2">
                <Avatar name={r.user} size={28} />
                <span className="text-sm font-semibold">{r.user}</span>
                <button className="text-xs border border-white rounded px-2 py-0.5">Takip et</button>
              </div>
              <p className="text-sm">{r.aciklama}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
