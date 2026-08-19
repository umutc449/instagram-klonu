import { useCallback, useState } from "react";
import { useTema } from "./context/TemaContext";
import { useKalici } from "./hooks/useKalici";
import { gradyan } from "./utils/helpers";
import { HIKAYELER, ILK_GONDERILER } from "./data/mock";

import SolMenu from "./components/SolMenu";
import KayanPanel from "./components/KayanPanel";
import MobilUstBar from "./components/MobilUstBar";
import MobilAltMenu from "./components/MobilAltMenu";
import HikayeIzleyici from "./components/HikayeIzleyici";
import OlusturModal from "./components/OlusturModal";
import Mesajlar from "./components/mesajlar/Mesajlar";

import AnaSayfa from "./pages/AnaSayfa";
import Kesfet from "./pages/Kesfet";
import Reels from "./pages/Reels";
import Profil from "./pages/Profil";

/**
 * Uygulama kabuğu: yönlendirme (sayfa state'i), gönderi verisi ve
 * üst seviye modal'lar burada. Görsel iş bileşenlere dağıtıldı.
 */
export default function App() {
  const { T } = useTema();
  const [sayfa, setSayfa] = useState("home");
  const [panel, setPanel] = useState(null); // "ara" | "bildirim" | null
  const [olustur, setOlustur] = useState(false);
  const [hikayeIdx, setHikayeIdx] = useState(null);
  const [gonderiler, setGonderiler] = useKalici("ig:gonderiler", ILK_GONDERILER);

  const begen = useCallback(
    (id, deger) =>
      setGonderiler((p) =>
        p.map((g) =>
          g.id === id ? { ...g, begendim: deger, begeni: g.begeni + (deger ? 1 : -1) } : g
        )
      ),
    [setGonderiler]
  );

  const kaydet = useCallback(
    (id) => setGonderiler((p) => p.map((g) => (g.id === id ? { ...g, kaydettim: !g.kaydettim } : g))),
    [setGonderiler]
  );

  const yorumEkle = useCallback(
    (id, metin) =>
      setGonderiler((p) =>
        p.map((g) => (g.id === id ? { ...g, yorumlar: [...g.yorumlar, { user: "sen", metin }] } : g))
      ),
    [setGonderiler]
  );

  const yeniGonderi = useCallback(
    (aciklama, art) => {
      setGonderiler((p) => [
        {
          id: Date.now(),
          user: "sen",
          konum: "",
          art: art || { bg: `bg-gradient-to-br ${gradyan(aciklama)}`, emoji: "📷" },
          begeni: 0,
          aciklama,
          etiketler: [],
          zaman: "şimdi",
          begendim: false,
          kaydettim: false,
          yorumlar: [],
        },
        ...p,
      ]);
      setOlustur(false);
      setSayfa("home");
    },
    [setGonderiler]
  );

  // Sol menü tıklaması: panel açar, modal açar ya da sayfa değiştirir.
  const menuSec = useCallback((m) => {
    if (m.panelMi) setPanel((p) => (p === m.id ? null : m.id));
    else if (m.id === "olustur") setOlustur(true);
    else {
      setPanel(null);
      setSayfa(m.id);
    }
  }, []);

  const mobilSec = useCallback((id) => (id === "olustur" ? setOlustur(true) : setSayfa(id)), []);

  return (
    <div className={`${T.bg} min-h-screen w-full flex`}>
      <SolMenu sayfa={sayfa} panel={panel} onSec={menuSec} />
      {panel && <KayanPanel panel={panel} kapat={() => setPanel(null)} />}

      <div className="flex-1 min-w-0 flex justify-center">
        <div className="w-full">
          <MobilUstBar />

          <main className="w-full max-w-[975px] mx-auto px-0 sm:px-4 pb-20 md:pb-8">
            {sayfa === "home" && (
              <AnaSayfa
                gonderiler={gonderiler}
                onBegen={begen}
                onKaydet={kaydet}
                onYorum={yorumEkle}
                onHikaye={setHikayeIdx}
              />
            )}
            {sayfa === "explore" && <Kesfet />}
            {sayfa === "reels" && <Reels />}
            {sayfa === "profil" && <Profil gonderiler={gonderiler} />}
            {sayfa === "mesaj" && <Mesajlar />}
          </main>
        </div>
      </div>

      <MobilAltMenu sayfa={sayfa} onSec={mobilSec} />

      {hikayeIdx !== null && (
        <HikayeIzleyici
          liste={HIKAYELER}
          index={hikayeIdx}
          setIndex={setHikayeIdx}
          kapat={() => setHikayeIdx(null)}
        />
      )}

      {olustur && <OlusturModal kapat={() => setOlustur(false)} kaydet={yeniGonderi} />}
    </div>
  );
}
