import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, Heart, Send } from "lucide-react";
import { GRADIENTS } from "../constants";
import { hash } from "../utils/helpers";
import Avatar from "./Avatar";

export default function HikayeIzleyici({ liste, index, setIndex, kapat }) {
  const [ilerleme, setIlerleme] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    setIlerleme(0);
    timer.current = setInterval(() => {
      setIlerleme((p) => {
        if (p >= 100) {
          clearInterval(timer.current);
          if (index < liste.length - 1) setIndex(index + 1);
          else kapat();
          return 100;
        }
        return p + 2;
      });
    }, 100);
    return () => clearInterval(timer.current);
  }, [index]);

  const h = liste[index];
  const g = GRADIENTS[hash(h.user) % GRADIENTS.length];

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950 flex items-center justify-center">
      <button onClick={kapat} className="absolute top-4 right-4 text-white p-2" aria-label="Kapat">
        <X size={28} />
      </button>
      <button
        onClick={() => index > 0 && setIndex(index - 1)}
        className="absolute left-2 sm:left-8 text-white/70 hover:text-white p-2"
        aria-label="Önceki"
      >
        <ChevronLeft size={32} />
      </button>
      <button
        onClick={() => (index < liste.length - 1 ? setIndex(index + 1) : kapat())}
        className="absolute right-2 sm:right-8 text-white/70 hover:text-white p-2"
        aria-label="Sonraki"
      >
        <ChevronRight size={32} />
      </button>

      <div className={`relative w-full max-w-[400px] aspect-[9/16] bg-gradient-to-br ${g} rounded-xl overflow-hidden`}>
        <div className="absolute top-2 left-2 right-2 flex gap-1">
          {liste.map((_, i) => (
            <div key={i} className="h-0.5 flex-1 bg-white/30 rounded overflow-hidden">
              <div
                className="h-full bg-white"
                style={{ width: i < index ? "100%" : i === index ? `${ilerleme}%` : "0%" }}
              />
            </div>
          ))}
        </div>
        <div className="absolute top-6 left-3 flex items-center gap-2 text-white">
          <Avatar name={h.user} size={30} />
          <span className="text-sm font-semibold">{h.user}</span>
          <span className="text-xs text-white/70">2sa</span>
        </div>
        <div className="h-full flex items-center justify-center text-6xl">✨</div>
        <div className="absolute bottom-4 left-3 right-3 flex items-center gap-2">
          <input
            placeholder="Yanıt gönder"
            className="flex-1 bg-white/10 border border-white/40 rounded-full px-4 py-2 text-sm text-white placeholder-white/70 outline-none"
          />
          <Heart size={24} className="text-white" />
          <Send size={24} className="text-white" />
        </div>
      </div>
    </div>
  );
}
