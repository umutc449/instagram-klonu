import { Heart, Send, Sun, Moon } from "lucide-react";
import { useTema } from "../context/TemaContext";

export default function MobilUstBar() {
  const { T, karanlik, setKaranlik } = useTema();

  return (
    <header
      className={`md:hidden sticky top-0 z-30 flex items-center justify-between px-4 h-14 border-b ${T.border} ${T.panel}`}
    >
      <span className="text-xl font-serif italic">Instagram</span>
      <div className="flex items-center gap-4">
        <button onClick={() => setKaranlik(!karanlik)} aria-label="Tema">
          {karanlik ? <Sun size={22} /> : <Moon size={22} />}
        </button>
        <Heart size={24} />
        <Send size={24} />
      </div>
    </header>
  );
}
