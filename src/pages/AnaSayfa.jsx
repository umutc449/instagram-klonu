import { useKalici } from "../hooks/useKalici";
import { useTema } from "../context/TemaContext";
import { HIKAYELER, ONERILER } from "../data/mock";
import Avatar from "../components/Avatar";
import HikayeHalkasi from "../components/HikayeHalkasi";
import Gonderi from "../components/Gonderi";

export default function AnaSayfa({ gonderiler, onBegen, onKaydet, onYorum, onHikaye }) {
  const { T } = useTema();
  const [takip, setTakip] = useKalici("ig:takip", {});

  return (
    <div className="flex gap-8 justify-center pt-0 sm:pt-6">
      <div className="w-full max-w-[470px]">
        {/* Hikayeler */}
        <div
          className={`flex gap-4 overflow-x-auto ig-scroll py-4 px-3 sm:px-0 border-b ${T.border} sm:border-0 mb-2 sm:mb-6`}
        >
          {HIKAYELER.map((h, i) => (
            <div key={h.user} className="flex flex-col items-center gap-1 w-[66px]">
              <HikayeHalkasi
                name={h.user}
                izlendi={h.izlendi}
                kendi={h.kendi}
                onClick={() => onHikaye(i)}
              />
              <span className="text-[11px] truncate w-full text-center">{h.user}</span>
            </div>
          ))}
        </div>

        {gonderiler.map((g) => (
          <Gonderi key={g.id} g={g} onBegen={onBegen} onKaydet={onKaydet} onYorum={onYorum} />
        ))}
      </div>

      {/* Sağ sütun */}
      <aside className="hidden xl:block w-[320px] pt-2">
        <div className="flex items-center gap-3 mb-6">
          <Avatar name="sen" size={56} />
          <div className="flex-1">
            <p className="text-sm font-semibold">sen</p>
            <p className={`text-sm ${T.sub}`}>Senin Adın</p>
          </div>
          <button className="text-xs font-semibold text-sky-500">Geç</button>
        </div>

        <div className="flex items-center justify-between mb-3">
          <p className={`text-sm font-semibold ${T.sub}`}>Senin için öneriler</p>
          <button className="text-xs font-semibold">Tümünü gör</button>
        </div>

        <ul className="space-y-3">
          {ONERILER.map((o) => (
            <li key={o.user} className="flex items-center gap-3">
              <Avatar name={o.user} size={32} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{o.user}</p>
                <p className={`text-xs ${T.sub} truncate`}>{o.not}</p>
              </div>
              <button
                onClick={() => setTakip((t) => ({ ...t, [o.user]: !t[o.user] }))}
                className={`text-xs font-semibold ${takip[o.user] ? T.sub : "text-sky-500"}`}
              >
                {takip[o.user] ? "Takiptesin" : "Takip et"}
              </button>
            </li>
          ))}
        </ul>

        <p className={`text-[11px] ${T.sub} mt-8 leading-5`}>
          Hakkında · Yardım · Basın · API · İş Fırsatları · Gizlilik · Koşullar
          <br />© 2026 DEMO — eğitim amaçlı arayüz çalışması
        </p>
      </aside>
    </div>
  );
}
