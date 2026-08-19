import { LayoutGrid, Bookmark } from "lucide-react";
import { useTema } from "../context/TemaContext";
import { KESFET } from "../data/mock";
import Avatar from "../components/Avatar";

export default function Profil({ gonderiler }) {
  const { T } = useTema();

  return (
    <div className="pt-6 px-4 sm:px-0">
      <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-16 mb-8">
        <Avatar name="sen" size={128} className="!w-[88px] !h-[88px] sm:!w-[150px] sm:!h-[150px] text-3xl" />
        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
            <h1 className="text-xl">sen</h1>
            <div className="flex gap-2">
              <button className={`text-sm font-semibold rounded-lg px-4 py-1.5 ${T.input}`}>
                Profili düzenle
              </button>
              <button className={`text-sm font-semibold rounded-lg px-4 py-1.5 ${T.input}`}>
                Arşivi gör
              </button>
            </div>
          </div>
          <div className="flex justify-center sm:justify-start gap-8 mb-4 text-sm">
            <span>
              <b>{gonderiler.filter((g) => g.user === "sen").length + 12}</b> gönderi
            </span>
            <span>
              <b>1.284</b> takipçi
            </span>
            <span>
              <b>317</b> takip
            </span>
          </div>
          <p className="text-sm font-semibold">Senin Adın</p>
          <p className={`text-sm ${T.sub}`}>Fotoğraf, kod ve kahve. İstanbul.</p>
        </div>
      </div>

      <div
        className={`flex justify-center gap-12 border-t ${T.border} text-xs font-semibold tracking-wide uppercase`}
      >
        <button className="py-4 border-t-2 border-current -mt-px flex items-center gap-1.5">
          <LayoutGrid size={12} /> Gönderiler
        </button>
        <button className={`py-4 flex items-center gap-1.5 ${T.sub}`}>
          <Bookmark size={12} /> Kaydedilenler
        </button>
      </div>

      <div className="grid grid-cols-3 gap-1 sm:gap-2 mt-1">
        {KESFET.slice(0, 9).map((k) => (
          <div key={k.id} className={`aspect-square ${k.bg} flex items-center justify-center`}>
            <span className="text-4xl">{k.emoji}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
