import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import {
  PlusSquare,
  ChevronLeft,
  Phone,
  Video,
  Info,
  Smile,
  Mic,
  Image as ImageIcon,
  Heart,
  Send,
} from "lucide-react";
import { useTema } from "../../context/TemaContext";
import { useKalici } from "../../hooks/useKalici";
import { saatSimdi } from "../../utils/helpers";
import { SOHBETLER } from "../../data/mock";
import Avatar from "../Avatar";
import Balon from "./Balon";

export default function Mesajlar() {
  const { T } = useTema();
  const [sohbetler, setSohbetler] = useKalici("ig:sohbetler", SOHBETLER);
  const [aktifId, setAktifId] = useState(null);
  const [taslak, setTaslak] = useState("");
  const [yaziyor, setYaziyor] = useState(false);
  const altRef = useRef(null);

  const aktif = sohbetler.find((s) => s.id === aktifId) || null;

  useEffect(() => {
    altRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [aktif?.mesajlar.length, yaziyor, aktifId]);

  const ac = useCallback(
    (id) => {
      setAktifId(id);
      setYaziyor(false);
      setSohbetler((p) => p.map((s) => (s.id === id ? { ...s, okunmamis: 0 } : s)));
    },
    [setSohbetler]
  );

  const ekle = useCallback(
    (id, mesaj) => {
      setSohbetler((p) => p.map((s) => (s.id === id ? { ...s, mesajlar: [...s.mesajlar, mesaj] } : s)));
    },
    [setSohbetler]
  );

  const gonder = (metin) => {
    const m = metin.trim();
    if (!m || !aktif) return;
    const id = aktif.id;
    ekle(id, { ben: true, metin: m, saat: saatSimdi(), gun: "Bugün" });
    setTaslak("");

    const bekle = 700 + Math.random() * 700;
    setTimeout(() => {
      setYaziyor(true);
      setTimeout(() => {
        const havuz = aktif.yanitlar;
        ekle(id, {
          ben: false,
          metin: havuz[Math.floor(Math.random() * havuz.length)],
          saat: saatSimdi(),
          gun: "Bugün",
        });
        setYaziyor(false);
      }, 1100 + Math.random() * 800);
    }, bekle);
  };

  const onizleme = (s) => {
    const son = s.mesajlar[s.mesajlar.length - 1];
    if (!son) return "";
    return `${son.ben ? "Sen: " : ""}${son.metin}`;
  };

  const sonBenimIndex = aktif ? aktif.mesajlar.map((m) => m.ben).lastIndexOf(true) : -1;

  return (
    <div className={`flex h-[calc(100dvh-112px)] md:h-screen border-l border-r ${T.border}`}>
      {/* Sohbet listesi */}
      <div
        className={`${aktif ? "hidden sm:flex" : "flex"} w-full sm:w-[340px] shrink-0 flex-col border-r ${T.border}`}
      >
        <div className={`flex items-center justify-between px-4 py-4 border-b ${T.border}`}>
          <span className="font-semibold">sen</span>
          <button aria-label="Yeni mesaj" className={`p-1.5 rounded ${T.hover}`}>
            <PlusSquare size={22} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          <p className="px-4 py-3 text-sm font-semibold">Mesajlar</p>
          {sohbetler.map((s) => (
            <button
              key={s.id}
              onClick={() => ac(s.id)}
              className={`w-full flex items-center gap-3 px-4 py-2 text-left ${T.hover} ${
                aktifId === s.id ? T.input : ""
              }`}
            >
              <div className="relative shrink-0">
                <Avatar name={s.user} size={52} />
                {s.cevrimici && (
                  <span className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-black" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className={`text-sm truncate ${s.okunmamis ? "font-semibold" : ""}`}>{s.user}</p>
                <p className={`text-xs truncate ${s.okunmamis ? "font-semibold" : T.sub}`}>
                  {onizleme(s)}
                </p>
              </div>
              {s.okunmamis > 0 && (
                <span className="shrink-0 min-w-[18px] h-[18px] px-1 rounded-full bg-sky-500 text-white text-[11px] font-semibold flex items-center justify-center">
                  {s.okunmamis}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Sohbet penceresi */}
      {aktif ? (
        <section className="flex-1 flex flex-col min-w-0">
          <header className={`flex items-center gap-3 px-3 sm:px-4 py-3 border-b ${T.border}`}>
            <button onClick={() => setAktifId(null)} className="sm:hidden p-1" aria-label="Geri">
              <ChevronLeft size={24} />
            </button>
            <Avatar name={aktif.user} size={40} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold truncate">{aktif.user}</p>
              <p className={`text-xs ${T.sub}`}>
                {aktif.cevrimici ? "Aktif" : `${aktif.sonGorulme} önce aktifti`}
              </p>
            </div>
            <button className={`p-2 rounded ${T.hover}`} aria-label="Sesli ara">
              <Phone size={22} />
            </button>
            <button className={`p-2 rounded ${T.hover}`} aria-label="Görüntülü ara">
              <Video size={24} />
            </button>
            <button className={`p-2 rounded ${T.hover}`} aria-label="Detaylar">
              <Info size={22} />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-4 space-y-2">
            <div className="flex flex-col items-center gap-2 pb-6">
              <Avatar name={aktif.user} size={72} />
              <p className="text-lg font-semibold">{aktif.ad}</p>
              <p className={`text-sm ${T.sub}`}>{aktif.user} · Instagram</p>
              <button className={`text-sm font-semibold rounded-lg px-4 py-1.5 mt-1 ${T.input}`}>
                Profili gör
              </button>
            </div>

            {aktif.mesajlar.map((m, i) => {
              const yeniGun = i === 0 || aktif.mesajlar[i - 1].gun !== m.gun;
              return (
                <Fragment key={i}>
                  {yeniGun && <p className={`text-center text-[11px] ${T.sub} py-3`}>{m.gun}</p>}
                  <Balon
                    m={m}
                    sonBenim={i === sonBenimIndex}
                    okundu={i < aktif.mesajlar.length - 1 || aktif.cevrimici}
                  />
                </Fragment>
              );
            })}

            {yaziyor && (
              <div className="flex items-end gap-2">
                <Avatar name={aktif.user} size={24} />
                <div className={`${T.input} rounded-3xl rounded-bl-md px-4 py-3 flex gap-1`}>
                  <span className="w-2 h-2 rounded-full bg-current ig-dot" />
                  <span className="w-2 h-2 rounded-full bg-current ig-dot" style={{ animationDelay: "0.2s" }} />
                  <span className="w-2 h-2 rounded-full bg-current ig-dot" style={{ animationDelay: "0.4s" }} />
                </div>
              </div>
            )}
            <div ref={altRef} />
          </div>

          <div className="flex gap-2 px-3 sm:px-4 pb-2 overflow-x-auto ig-scroll">
            {["Tamam 👍", "Görüşürüz", "Ne zaman?", "Harika!"].map((h) => (
              <button
                key={h}
                onClick={() => gonder(h)}
                className={`shrink-0 text-xs rounded-full border ${T.border} px-3 py-1.5 ${T.hover}`}
              >
                {h}
              </button>
            ))}
          </div>

          <div className="px-3 sm:px-4 pb-4">
            <div className={`flex items-center gap-2 border ${T.border} rounded-full px-3 py-2`}>
              <Smile size={24} className="shrink-0" />
              <input
                value={taslak}
                onChange={(e) => setTaslak(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && gonder(taslak)}
                placeholder="Mesaj yaz…"
                className="flex-1 bg-transparent text-sm outline-none min-w-0"
              />
              {taslak.trim() ? (
                <button
                  onClick={() => gonder(taslak)}
                  className="text-sm font-semibold text-sky-500 shrink-0"
                >
                  Gönder
                </button>
              ) : (
                <div className="flex items-center gap-3 shrink-0">
                  <button aria-label="Sesli mesaj">
                    <Mic size={22} />
                  </button>
                  <button aria-label="Fotoğraf ekle">
                    <ImageIcon size={22} />
                  </button>
                  <button onClick={() => gonder("❤️")} aria-label="Kalp gönder">
                    <Heart size={22} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      ) : (
        <div className="hidden sm:flex flex-1 flex-col items-center justify-center gap-4">
          <div className={`w-24 h-24 rounded-full border-2 ${T.border} flex items-center justify-center`}>
            <Send size={40} />
          </div>
          <p className="text-xl">Mesajların</p>
          <p className={`text-sm ${T.sub}`}>Soldan bir sohbet seç ya da yeni bir tane başlat.</p>
          <button
            onClick={() => ac(sohbetler[0].id)}
            className="bg-sky-500 text-white text-sm font-semibold rounded-lg px-4 py-1.5"
          >
            Mesaj gönder
          </button>
        </div>
      )}
    </div>
  );
}
