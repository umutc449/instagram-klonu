import { useState } from "react";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Smile } from "lucide-react";
import { useTema } from "../context/TemaContext";
import { sayi } from "../utils/helpers";
import HikayeHalkasi from "./HikayeHalkasi";
import Poster from "./Poster";

export default function Gonderi({ g, onBegen, onKaydet, onYorum }) {
  const { T } = useTema();
  const [yorum, setYorum] = useState("");
  const [kalp, setKalp] = useState(false);
  const [hepsi, setHepsi] = useState(false);

  const begenTetikle = () => {
    if (!g.begendim) onBegen(g.id, true);
    setKalp(true);
    setTimeout(() => setKalp(false), 800);
  };

  const gonder = () => {
    const m = yorum.trim();
    if (!m) return;
    onYorum(g.id, m);
    setYorum("");
  };

  return (
    <article className={`border-b ${T.border} pb-4 mb-4 sm:border sm:rounded-lg sm:mb-6`}>
      <header className="flex items-center gap-3 px-3 py-3">
        <HikayeHalkasi name={g.user} size={32} />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-sm font-semibold truncate">{g.user}</p>
          {g.konum && <p className={`text-xs ${T.sub} truncate`}>{g.konum}</p>}
        </div>
        <button className={`p-1 rounded ${T.hover}`} aria-label="Seçenekler">
          <MoreHorizontal size={20} />
        </button>
      </header>

      {/* Beğeni: çift tıklama ya da Enter/Space (klavye erişilebilirliği) için button */}
      <button
        type="button"
        onClick={begenTetikle}
        onDoubleClick={begenTetikle}
        aria-label="Gönderiyi beğen"
        className="relative w-full block text-left select-none"
      >
        <Poster art={g.art} className="aspect-square" />
        {kalp && (
          <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Heart size={110} className="text-white drop-shadow-2xl ig-pop" fill="currentColor" />
          </span>
        )}
      </button>

      <div className="flex items-center gap-4 px-3 pt-3">
        <button
          onClick={() => onBegen(g.id, !g.begendim)}
          aria-label={g.begendim ? "Beğeniyi geri al" : "Beğen"}
          className="transition-transform active:scale-90"
        >
          <Heart
            size={24}
            className={g.begendim ? "text-rose-500" : ""}
            fill={g.begendim ? "currentColor" : "none"}
          />
        </button>
        <button aria-label="Yorum yap" className="transition-transform active:scale-90">
          <MessageCircle size={24} />
        </button>
        <button aria-label="Paylaş" className="transition-transform active:scale-90">
          <Send size={24} />
        </button>
        <button
          onClick={() => onKaydet(g.id)}
          aria-label="Kaydet"
          className="ml-auto transition-transform active:scale-90"
        >
          <Bookmark size={24} fill={g.kaydettim ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="px-3 pt-2 space-y-1">
        <p className="text-sm font-semibold">{sayi(g.begeni)} beğenme</p>
        <p className="text-sm">
          <span className="font-semibold mr-1.5">{g.user}</span>
          {g.aciklama}{" "}
          <span className="text-sky-600 dark:text-sky-400">
            {g.etiketler.map((e) => `#${e}`).join(" ")}
          </span>
        </p>

        {g.yorumlar.length > 1 && !hepsi && (
          <button onClick={() => setHepsi(true)} className={`text-sm ${T.sub}`}>
            {g.yorumlar.length} yorumun tümünü gör
          </button>
        )}
        {(hepsi ? g.yorumlar : g.yorumlar.slice(-1)).map((y, i) => (
          <p key={i} className="text-sm">
            <span className="font-semibold mr-1.5">{y.user}</span>
            {y.metin}
          </p>
        ))}
        <p className={`text-[11px] uppercase tracking-wide ${T.sub} pt-1`}>{g.zaman}</p>
      </div>

      <div className={`hidden sm:flex items-center gap-2 mt-3 px-3 pt-3 border-t ${T.border}`}>
        <Smile size={22} className={T.sub} />
        <input
          value={yorum}
          onChange={(e) => setYorum(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && gonder()}
          placeholder="Yorum ekle…"
          className="flex-1 bg-transparent text-sm outline-none py-1"
        />
        <button
          onClick={gonder}
          disabled={!yorum.trim()}
          className="text-sm font-semibold text-sky-500 disabled:opacity-40"
        >
          Paylaş
        </button>
      </div>
    </article>
  );
}
