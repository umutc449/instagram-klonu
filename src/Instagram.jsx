import React, { useState, useEffect, useRef } from "react";
import {
  Home,
  Search,
  Compass,
  Film,
  MessageCircle,
  Heart,
  PlusSquare,
  Menu,
  Bookmark,
  MoreHorizontal,
  Send,
  Smile,
  X,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Volume2,
  Phone,
  Video,
  Info,
  Image as ImageIcon,
  Mic,
  Check,
  CheckCheck,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Yardımcılar                                                         */
/* ------------------------------------------------------------------ */

const GRADIENTS = [
  "from-rose-400 to-orange-300",
  "from-sky-400 to-indigo-500",
  "from-emerald-400 to-teal-500",
  "from-fuchsia-500 to-purple-600",
  "from-amber-400 to-pink-500",
  "from-cyan-400 to-blue-600",
  "from-lime-400 to-emerald-600",
  "from-violet-500 to-rose-400",
];

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

function initials(name) {
  return name.replace(/[^a-zA-Z0-9._]/g, "").slice(0, 2).toUpperCase();
}

function sayi(n) {
  return n.toLocaleString("tr-TR");
}

/* ------------------------------------------------------------------ */
/* Veri                                                                */
/* ------------------------------------------------------------------ */

const HIKAYELER = [
  { user: "senin_hikayen", kendi: true, izlendi: false },
  { user: "elifkaya", izlendi: false },
  { user: "mert.dmr", izlendi: false },
  { user: "zeynep_ada", izlendi: false },
  { user: "kahve.durak", izlendi: true },
  { user: "burak_yz", izlendi: true },
  { user: "ayseninmutfagi", izlendi: false },
  { user: "istanbul.kadraj", izlendi: true },
  { user: "deniz.trk", izlendi: false },
];

const ILK_GONDERILER = [
  {
    id: 1,
    user: "istanbul.kadraj",
    konum: "Kuzguncuk, İstanbul",
    art: { bg: "bg-gradient-to-br from-orange-300 via-rose-400 to-purple-500", emoji: "🌇" },
    begeni: 2841,
    aciklama: "Gün batımında sahil kenarı. Bu şehrin ışığı başka.",
    etiketler: ["istanbul", "günbatımı", "sokakfotoğrafçılığı"],
    zaman: "3 saat önce",
    begendim: false,
    kaydettim: false,
    yorumlar: [
      { user: "elifkaya", metin: "Renkler efsane olmuş 😍" },
      { user: "mert.dmr", metin: "Hangi lensle çektin?" },
    ],
  },
  {
    id: 2,
    user: "ayseninmutfagi",
    konum: "Ev",
    art: { bg: "bg-gradient-to-br from-amber-200 via-orange-300 to-red-400", emoji: "🍲" },
    begeni: 1207,
    aciklama: "Pazar günü mercimek çorbası tarifi profilimde. Üzerine bol limon şart.",
    etiketler: ["yemek", "tarif", "evyapımı"],
    zaman: "6 saat önce",
    begendim: true,
    kaydettim: true,
    yorumlar: [{ user: "zeynep_ada", metin: "Bugün deniyorum bunu" }],
  },
  {
    id: 3,
    user: "mert.dmr",
    konum: "Uludağ",
    art: { bg: "bg-gradient-to-br from-slate-200 via-sky-300 to-indigo-500", emoji: "🏔️" },
    begeni: 5630,
    aciklama: "Sabah 6'da kalkmaya değdi. Zirvede sis yoktu.",
    etiketler: ["doğa", "kamp", "uludağ"],
    zaman: "9 saat önce",
    begendim: false,
    kaydettim: false,
    yorumlar: [
      { user: "burak_yz", metin: "Bir dahakine haber ver 🙌" },
      { user: "deniz.trk", metin: "Manzara çok temiz" },
      { user: "kahve.durak", metin: "İnanılmaz" },
    ],
  },
  {
    id: 4,
    user: "kahve.durak",
    konum: "Moda, Kadıköy",
    art: { bg: "bg-gradient-to-br from-stone-300 via-amber-600 to-stone-800", emoji: "☕" },
    begeni: 894,
    aciklama: "Yeni demleme: Etiyopya Yirgacheffe. Hafta boyu menüde.",
    etiketler: ["kahve", "kadıköy", "filtrekahve"],
    zaman: "1 gün önce",
    begendim: false,
    kaydettim: false,
    yorumlar: [{ user: "elifkaya", metin: "Yarın uğruyorum" }],
  },
];

const ONERILER = [
  { user: "seda.ylmz", not: "elifkaya takip ediyor" },
  { user: "anadoluyolculuk", not: "Senin için" },
  { user: "kod.gunlugu", not: "mert.dmr takip ediyor" },
  { user: "pati.dostlari", not: "Senin için" },
  { user: "vinyl.arsivi", not: "Senin için" },
];

const KESFET = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  emoji: ["🌊", "🎧", "🐈", "🚲", "🍜", "📚", "🌵", "🎸", "🏛️", "🍰", "🛶", "🌙", "🎨", "⛩️", "🥾"][i],
  bg: `bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]}`,
  begeni: 200 + ((i * 733) % 4000),
  yorum: 5 + ((i * 41) % 90),
}));

const SOHBETLER = [
  {
    id: "elifkaya",
    user: "elifkaya",
    ad: "Elif Kaya",
    cevrimici: true,
    okunmamis: 2,
    yanitlar: [
      "Haha aynen 😄",
      "Bir saniye, bakıyorum",
      "Tamam o zaman cumartesi diyelim",
      "Sana fotoğrafları atacağım akşam",
    ],
    mesajlar: [
      { ben: false, metin: "Selaaam, dün paylaştığın kareyi gördüm", saat: "20:14", gun: "Dün" },
      { ben: true, metin: "Teşekkürler! Sahilde yakaladım, ışık tam oturdu", saat: "20:16", gun: "Dün" },
      { ben: false, metin: "Hangi saatteydi? Ben de gitmek istiyorum", saat: "20:17", gun: "Dün" },
      { ben: true, metin: "Gün batımından 20 dk önce. Erken git, kalabalık oluyor", saat: "20:19", gun: "Dün" },
      { ben: false, metin: "Cumartesi müsait misin? Beraber çıkalım", saat: "09:41", gun: "Bugün" },
      { ben: false, metin: "Bir de yeni objektifimi denemek istiyorum 👀", saat: "09:41", gun: "Bugün" },
    ],
  },
  {
    id: "mert.dmr",
    user: "mert.dmr",
    ad: "Mert Demir",
    cevrimici: false,
    sonGorulme: "2 sa",
    okunmamis: 0,
    yanitlar: ["👍", "Anlaştık", "Ben de öyle düşünmüştüm", "Akşam konuşalım"],
    mesajlar: [
      { ben: false, metin: "Uludağ fotoğrafları hazır", saat: "11:02", gun: "Dün" },
      { ben: true, metin: "Sabırsızlanıyorum, at gelsin", saat: "11:30", gun: "Dün" },
      { ben: false, tip: "gonderi", metin: "Bir gönderi paylaştı", saat: "11:31", gun: "Dün", emoji: "🏔️" },
      { ben: true, metin: "Zirve karesi harika olmuş", saat: "11:45", gun: "Dün" },
      { ben: false, metin: "Bir dahakine kamp da kuralım, iki günlük", saat: "12:03", gun: "Dün" },
    ],
  },
  {
    id: "kahve.durak",
    user: "kahve.durak",
    ad: "Kahve Durak",
    cevrimici: true,
    okunmamis: 1,
    yanitlar: ["Rezervasyonunu aldık ☕", "Hafta içi daha sakin oluyor", "Tabii, bekleriz"],
    mesajlar: [
      { ben: true, metin: "Merhaba, cumartesi öğleden sonra yeriniz var mı?", saat: "15:20", gun: "Pazartesi" },
      { ben: false, metin: "Merhaba! 16:00 sonrası müsaidiz", saat: "15:26", gun: "Pazartesi" },
      { ben: true, metin: "Süper, 2 kişi için 16:30 yazalım", saat: "15:28", gun: "Pazartesi" },
      { ben: false, metin: "Yeni Yirgacheffe'yi de tattırırız 🙂", saat: "10:05", gun: "Bugün" },
    ],
  },
  {
    id: "zeynep_ada",
    user: "zeynep_ada",
    ad: "Zeynep Ada",
    cevrimici: false,
    sonGorulme: "1 g",
    okunmamis: 0,
    yanitlar: ["Denedim, çok iyiydi!", "Tarifi kaydettim", "Yarın yazarım"],
    mesajlar: [
      { ben: false, metin: "Mercimek çorbası tarifini nereden aldın?", saat: "18:40", gun: "Salı" },
      { ben: true, metin: "ayseninmutfagi profilinde var, sabit hikayelerde", saat: "18:52", gun: "Salı" },
      { ben: false, metin: "Buldum, teşekkürler 🙏", saat: "19:00", gun: "Salı" },
    ],
  },
  {
    id: "deniz.trk",
    user: "deniz.trk",
    ad: "Deniz Türk",
    cevrimici: false,
    sonGorulme: "3 g",
    okunmamis: 0,
    yanitlar: ["Rota hazır olunca atarım", "Pazar sabahı 07:00 nasıl?", "👌"],
    mesajlar: [
      { ben: true, metin: "Koşu rotasını paylaşır mısın?", saat: "08:12", gun: "Cuma" },
      { ben: false, metin: "Tabii, Caddebostan'dan başlıyorum, 8 km", saat: "08:30", gun: "Cuma" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Küçük bileşenler                                                    */
/* ------------------------------------------------------------------ */

function Avatar({ name, size = 32, className = "" }) {
  const g = GRADIENTS[hash(name) % GRADIENTS.length];
  return (
    <div
      className={`shrink-0 rounded-full bg-gradient-to-br ${g} flex items-center justify-center text-white font-semibold select-none ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials(name)}
    </div>
  );
}

function HikayeHalkasi({ name, izlendi, kendi, size = 56, onClick }) {
  return (
    <button onClick={onClick} className="relative shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-full">
      <div
        className={`rounded-full p-[2px] ${
          izlendi
            ? "bg-neutral-300 dark:bg-neutral-700"
            : "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600"
        }`}
      >
        <div className="rounded-full p-[2px] bg-white dark:bg-black">
          <Avatar name={name} size={size} />
        </div>
      </div>
      {kendi && (
        <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-sky-500 text-white text-sm leading-[18px] font-bold border-2 border-white dark:border-black">
          +
        </span>
      )}
    </button>
  );
}

function Poster({ art, className = "" }) {
  return (
    <div className={`relative w-full ${art.bg} flex items-center justify-center overflow-hidden ${className}`}>
      <div className="absolute -left-16 -top-16 w-64 h-64 rounded-full bg-white/25 blur-3xl" />
      <div className="absolute -right-12 bottom-0 w-56 h-56 rounded-full bg-black/20 blur-3xl" />
      <span className="relative text-7xl sm:text-8xl drop-shadow-lg select-none">{art.emoji}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Gönderi kartı                                                       */
/* ------------------------------------------------------------------ */

function Gonderi({ g, T, onBegen, onKaydet, onYorum }) {
  const [yorum, setYorum] = useState("");
  const [kalp, setKalp] = useState(false);
  const [hepsi, setHepsi] = useState(false);

  const ciftTiklama = () => {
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
      {/* Başlık */}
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

      {/* Görsel */}
      <div className="relative select-none" onDoubleClick={ciftTiklama}>
        <Poster art={g.art} className="aspect-square" />
        {kalp && (
          <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Heart size={110} className="text-white drop-shadow-2xl ig-pop" fill="currentColor" />
          </span>
        )}
      </div>

      {/* Aksiyonlar */}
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

      {/* Metin */}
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

      {/* Yorum kutusu */}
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

/* ------------------------------------------------------------------ */
/* Hikaye izleyici                                                     */
/* ------------------------------------------------------------------ */

function HikayeIzleyici({ liste, index, setIndex, kapat }) {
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

/* ------------------------------------------------------------------ */
/* Ana bileşen                                                         */
/* ------------------------------------------------------------------ */

export default function Instagram() {
  const [karanlik, setKaranlik] = useState(true);
  const [sayfa, setSayfa] = useState("home");
  const [gonderiler, setGonderiler] = useState(ILK_GONDERILER);
  const [hikayeIdx, setHikayeIdx] = useState(null);
  const [panel, setPanel] = useState(null); // "ara" | "bildirim"
  const [olustur, setOlustur] = useState(false);
  const [takip, setTakip] = useState({});

  const T = karanlik
    ? {
        bg: "bg-black text-white",
        sub: "text-neutral-400",
        border: "border-neutral-800",
        hover: "hover:bg-neutral-900",
        panel: "bg-black",
        input: "bg-neutral-800",
      }
    : {
        bg: "bg-white text-neutral-900",
        sub: "text-neutral-500",
        border: "border-neutral-200",
        hover: "hover:bg-neutral-100",
        panel: "bg-white",
        input: "bg-neutral-100",
      };

  const begen = (id, deger) =>
    setGonderiler((p) =>
      p.map((g) =>
        g.id === id ? { ...g, begendim: deger, begeni: g.begeni + (deger ? 1 : -1) } : g
      )
    );

  const kaydet = (id) =>
    setGonderiler((p) => p.map((g) => (g.id === id ? { ...g, kaydettim: !g.kaydettim } : g)));

  const yorumEkle = (id, metin) =>
    setGonderiler((p) =>
      p.map((g) =>
        g.id === id ? { ...g, yorumlar: [...g.yorumlar, { user: "sen", metin }] } : g
      )
    );

  const yeniGonderi = (aciklama, emoji) => {
    setGonderiler((p) => [
      {
        id: Date.now(),
        user: "sen",
        konum: "",
        art: { bg: `bg-gradient-to-br ${GRADIENTS[hash(aciklama + emoji) % GRADIENTS.length]}`, emoji },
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
  };

  const menu = [
    { id: "home", ad: "Ana sayfa", icon: Home },
    { id: "ara", ad: "Ara", icon: Search, panelMi: true },
    { id: "explore", ad: "Keşfet", icon: Compass },
    { id: "reels", ad: "Reels", icon: Film },
    { id: "mesaj", ad: "Mesajlar", icon: MessageCircle },
    { id: "bildirim", ad: "Bildirimler", icon: Heart, panelMi: true },
    { id: "olustur", ad: "Oluştur", icon: PlusSquare },
    { id: "profil", ad: "Profil", icon: LayoutGrid },
  ];

  const tikla = (m) => {
    if (m.panelMi) setPanel(panel === m.id ? null : m.id);
    else if (m.id === "olustur") setOlustur(true);
    else {
      setPanel(null);
      setSayfa(m.id);
    }
  };

  const daraltilmis = panel !== null;

  return (
    <div className={`${T.bg} min-h-screen w-full flex`}>
      <style>{`
        @keyframes igPop {
          0% { transform: scale(0.3); opacity: 0; }
          25% { transform: scale(1.15); opacity: 1; }
          60% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.1); opacity: 0; }
        }
        .ig-pop { animation: igPop 0.8s ease-out forwards; }
        @keyframes igBlink {
          0%, 60%, 100% { opacity: 0.25; transform: translateY(0); }
          30% { opacity: 1; transform: translateY(-3px); }
        }
        .ig-dot { animation: igBlink 1.2s infinite; }
        @keyframes igIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .ig-in { animation: igIn 0.18s ease-out; }
        @media (prefers-reduced-motion: reduce) {
          .ig-pop { animation-duration: 0.01s; }
        }
        .ig-scroll::-webkit-scrollbar { display: none; }
        .ig-scroll { scrollbar-width: none; }
      `}</style>

      {/* ---------------- Sol menü (masaüstü) ---------------- */}
      <nav
        className={`hidden md:flex flex-col shrink-0 border-r ${T.border} p-3 sticky top-0 h-screen transition-all ${
          daraltilmis ? "w-[73px]" : "w-[72px] lg:w-[245px]"
        }`}
      >
        <div className="px-2 py-6">
          {daraltilmis ? (
            <Compass size={26} />
          ) : (
            <>
              <span className="hidden lg:block text-2xl font-serif italic tracking-tight">Instagram</span>
              <Compass size={26} className="lg:hidden" />
            </>
          )}
        </div>

        <ul className="flex-1 space-y-1">
          {menu.map((m) => {
            const Icon = m.icon;
            const aktif = sayfa === m.id || panel === m.id;
            return (
              <li key={m.id}>
                <button
                  onClick={() => tikla(m)}
                  className={`w-full flex items-center gap-4 rounded-lg px-3 py-3 ${T.hover} transition ${
                    aktif ? "font-bold" : ""
                  }`}
                >
                  <Icon size={24} strokeWidth={aktif ? 2.4 : 1.8} />
                  <span className={`text-[15px] ${daraltilmis ? "hidden" : "hidden lg:inline"}`}>{m.ad}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <button
          onClick={() => setKaranlik(!karanlik)}
          className={`flex items-center gap-4 rounded-lg px-3 py-3 ${T.hover}`}
        >
          {karanlik ? <Sun size={24} /> : <Moon size={24} />}
          <span className={`text-[15px] ${daraltilmis ? "hidden" : "hidden lg:inline"}`}>
            {karanlik ? "Aydınlık tema" : "Karanlık tema"}
          </span>
        </button>
        <button className={`flex items-center gap-4 rounded-lg px-3 py-3 ${T.hover}`}>
          <Menu size={24} />
          <span className={`text-[15px] ${daraltilmis ? "hidden" : "hidden lg:inline"}`}>Daha fazla</span>
        </button>
      </nav>

      {/* ---------------- Kayan panel ---------------- */}
      {panel && (
        <aside
          className={`hidden md:block w-[397px] shrink-0 border-r ${T.border} ${T.panel} sticky top-0 h-screen p-6 overflow-y-auto`}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">{panel === "ara" ? "Ara" : "Bildirimler"}</h2>
            <button onClick={() => setPanel(null)} className={`p-1 rounded ${T.hover}`} aria-label="Kapat">
              <X size={20} />
            </button>
          </div>

          {panel === "ara" ? (
            <>
              <input
                placeholder="Ara"
                className={`w-full rounded-lg px-4 py-2 text-sm outline-none ${T.input}`}
              />
              <p className={`text-sm font-semibold mt-6 mb-3`}>Son aramalar</p>
              <ul className="space-y-1">
                {ONERILER.map((o) => (
                  <li key={o.user}>
                    <button className={`w-full flex items-center gap-3 rounded-lg p-2 ${T.hover}`}>
                      <Avatar name={o.user} size={44} />
                      <span className="text-left">
                        <span className="block text-sm font-semibold">{o.user}</span>
                        <span className={`block text-xs ${T.sub}`}>{o.not}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <ul className="space-y-4">
              {[
                { u: "elifkaya", t: "gönderini beğendi.", z: "2sa" },
                { u: "mert.dmr", t: "seni takip etmeye başladı.", z: "5sa" },
                { u: "kahve.durak", t: "bir yorumda senden bahsetti.", z: "1g" },
                { u: "zeynep_ada", t: "hikayeni yanıtladı.", z: "2g" },
              ].map((b, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Avatar name={b.u} size={44} />
                  <p className="text-sm flex-1">
                    <span className="font-semibold">{b.u}</span> {b.t}{" "}
                    <span className={T.sub}>{b.z}</span>
                  </p>
                  <button className="text-xs font-semibold bg-sky-500 text-white rounded-lg px-4 py-1.5">
                    Takip et
                  </button>
                </li>
              ))}
            </ul>
          )}
        </aside>
      )}

      {/* ---------------- İçerik ---------------- */}
      <div className="flex-1 min-w-0 flex justify-center">
        {/* Mobil üst bar */}
        <div className="w-full">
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

          <main className="w-full max-w-[975px] mx-auto px-0 sm:px-4 pb-20 md:pb-8">
            {sayfa === "home" && (
              <div className="flex gap-8 justify-center pt-0 sm:pt-6">
                <div className="w-full max-w-[470px]">
                  {/* Hikayeler */}
                  <div className={`flex gap-4 overflow-x-auto ig-scroll py-4 px-3 sm:px-0 border-b ${T.border} sm:border-0 mb-2 sm:mb-6`}>
                    {HIKAYELER.map((h, i) => (
                      <div key={h.user} className="flex flex-col items-center gap-1 w-[66px]">
                        <HikayeHalkasi
                          name={h.user}
                          izlendi={h.izlendi}
                          kendi={h.kendi}
                          onClick={() => setHikayeIdx(i)}
                        />
                        <span className="text-[11px] truncate w-full text-center">{h.user}</span>
                      </div>
                    ))}
                  </div>

                  {gonderiler.map((g) => (
                    <Gonderi
                      key={g.id}
                      g={g}
                      T={T}
                      onBegen={begen}
                      onKaydet={kaydet}
                      onYorum={yorumEkle}
                    />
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
            )}

            {sayfa === "explore" && (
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
            )}

            {sayfa === "reels" && (
              <div className="flex justify-center py-4">
                <div className="w-full max-w-[400px] space-y-4">
                  {["🎬", "🐕", "🍳"].map((e, i) => (
                    <div
                      key={i}
                      className={`relative aspect-[9/16] rounded-xl overflow-hidden bg-gradient-to-br ${GRADIENTS[i + 2]}`}
                    >
                      <span className="absolute inset-0 flex items-center justify-center text-7xl">{e}</span>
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
                          <Avatar name={["deniz.trk", "pati.dostlari", "ayseninmutfagi"][i]} size={28} />
                          <span className="text-sm font-semibold">
                            {["deniz.trk", "pati.dostlari", "ayseninmutfagi"][i]}
                          </span>
                          <button className="text-xs border border-white rounded px-2 py-0.5">
                            Takip et
                          </button>
                        </div>
                        <p className="text-sm">
                          {["Sabah koşusu rotası", "Yeni dostumuz sahiplendirildi 🐾", "60 saniyede menemen"][i]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sayfa === "profil" && (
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
                    <p className={`text-sm ${T.sub}`}>
                      Fotoğraf, kod ve kahve. İstanbul.
                    </p>
                  </div>
                </div>

                <div className={`flex justify-center gap-12 border-t ${T.border} text-xs font-semibold tracking-wide uppercase`}>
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
            )}

            {sayfa === "mesaj" && <Mesajlar T={T} />}
          </main>
        </div>
      </div>

      {/* ---------------- Mobil alt menü ---------------- */}
      <nav
        className={`md:hidden fixed bottom-0 inset-x-0 z-30 flex items-center justify-around h-14 border-t ${T.border} ${T.panel}`}
      >
        {[
          { id: "home", icon: Home },
          { id: "explore", icon: Search },
          { id: "reels", icon: Film },
          { id: "olustur", icon: PlusSquare },
          { id: "profil", icon: LayoutGrid },
        ].map((m) => {
          const Icon = m.icon;
          return (
            <button
              key={m.id}
              onClick={() => (m.id === "olustur" ? setOlustur(true) : setSayfa(m.id))}
              className="p-2"
              aria-label={m.id}
            >
              <Icon size={26} strokeWidth={sayfa === m.id ? 2.5 : 1.8} />
            </button>
          );
        })}
      </nav>

      {/* ---------------- Hikaye izleyici ---------------- */}
      {hikayeIdx !== null && (
        <HikayeIzleyici
          liste={HIKAYELER}
          index={hikayeIdx}
          setIndex={setHikayeIdx}
          kapat={() => setHikayeIdx(null)}
        />
      )}

      {/* ---------------- Gönderi oluştur ---------------- */}
      {olustur && <OlusturModal T={T} kapat={() => setOlustur(false)} kaydet={yeniGonderi} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mesajlar                                                            */
/* ------------------------------------------------------------------ */

function saatSimdi() {
  return new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
}

function Balon({ m, T, okundu, sonBenim }) {
  if (m.tip === "gonderi") {
    return (
      <div className={`flex ${m.ben ? "justify-end" : "justify-start"} ig-in`}>
        <div className={`w-52 rounded-2xl overflow-hidden border ${T.border}`}>
          <div className="aspect-square bg-gradient-to-br from-slate-300 via-sky-400 to-indigo-600 flex items-center justify-center text-5xl">
            {m.emoji}
          </div>
          <p className={`text-xs px-3 py-2 ${T.sub}`}>{m.metin}</p>
        </div>
      </div>
    );
  }

  const tekEmoji = /^\p{Extended_Pictographic}{1,3}$/u.test(m.metin.trim());

  return (
    <div className={`flex flex-col ${m.ben ? "items-end" : "items-start"} ig-in`}>
      <div
        className={
          tekEmoji
            ? "text-4xl px-1"
            : `max-w-[75%] sm:max-w-[65%] px-3.5 py-2 text-sm leading-relaxed rounded-3xl ${
                m.ben ? "bg-sky-500 text-white rounded-br-md" : `${T.input} rounded-bl-md`
              }`
        }
      >
        {m.metin}
      </div>
      <span className={`text-[10px] ${T.sub} mt-0.5 px-1 flex items-center gap-1`}>
        {m.saat}
        {m.ben && sonBenim && (okundu ? <CheckCheck size={12} className="text-sky-500" /> : <Check size={12} />)}
      </span>
    </div>
  );
}

function Mesajlar({ T }) {
  const [sohbetler, setSohbetler] = useState(SOHBETLER);
  const [aktifId, setAktifId] = useState(null);
  const [taslak, setTaslak] = useState("");
  const [yaziyor, setYaziyor] = useState(false);
  const altRef = useRef(null);

  const aktif = sohbetler.find((s) => s.id === aktifId) || null;

  useEffect(() => {
    altRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [aktif?.mesajlar.length, yaziyor, aktifId]);

  const ac = (id) => {
    setAktifId(id);
    setYaziyor(false);
    setSohbetler((p) => p.map((s) => (s.id === id ? { ...s, okunmamis: 0 } : s)));
  };

  const ekle = (id, mesaj) =>
    setSohbetler((p) =>
      p.map((s) => (s.id === id ? { ...s, mesajlar: [...s.mesajlar, mesaj] } : s))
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

  const sonBenimIndex = aktif
    ? aktif.mesajlar.map((m) => m.ben).lastIndexOf(true)
    : -1;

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

          {/* Mesajlar */}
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
                <React.Fragment key={i}>
                  {yeniGun && (
                    <p className={`text-center text-[11px] ${T.sub} py-3`}>{m.gun}</p>
                  )}
                  <Balon
                    m={m}
                    T={T}
                    sonBenim={i === sonBenimIndex}
                    okundu={i < aktif.mesajlar.length - 1 || aktif.cevrimici}
                  />
                </React.Fragment>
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

          {/* Hızlı yanıtlar */}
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

          {/* Yazma alanı */}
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

/* ------------------------------------------------------------------ */
/* Oluştur modalı                                                      */
/* ------------------------------------------------------------------ */

function OlusturModal({ T, kapat, kaydet }) {
  const [aciklama, setAciklama] = useState("");
  const [emoji, setEmoji] = useState("🌄");
  const secenekler = ["🌄", "🐈", "🍜", "🎧", "🌊", "📷", "🚲", "🌵"];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" onClick={kapat}>
      <div
        className={`${T.panel} ${T.bg} w-full max-w-[720px] rounded-xl overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`flex items-center justify-between px-4 py-3 border-b ${T.border}`}>
          <button onClick={kapat} className="text-sm">
            İptal
          </button>
          <h2 className="text-base font-semibold">Yeni gönderi oluştur</h2>
          <button
            onClick={() => aciklama.trim() && kaydet(aciklama.trim(), emoji)}
            disabled={!aciklama.trim()}
            className="text-sm font-semibold text-sky-500 disabled:opacity-40"
          >
            Paylaş
          </button>
        </div>

        <div className="sm:flex">
          <div className="sm:w-1/2">
            <Poster
              art={{ bg: `bg-gradient-to-br ${GRADIENTS[hash(aciklama + emoji) % GRADIENTS.length]}`, emoji }}
              className="aspect-square"
            />
          </div>
          <div className="sm:w-1/2 p-4 space-y-4">
            <div className="flex items-center gap-2">
              <Avatar name="sen" size={28} />
              <span className="text-sm font-semibold">sen</span>
            </div>
            <textarea
              value={aciklama}
              onChange={(e) => setAciklama(e.target.value)}
              maxLength={2200}
              rows={5}
              placeholder="Bir açıklama yaz…"
              className="w-full bg-transparent text-sm outline-none resize-none"
            />
            <p className={`text-xs ${T.sub}`}>{aciklama.length}/2.200</p>
            <div>
              <p className="text-xs font-semibold mb-2">Kapak seç</p>
              <div className="flex flex-wrap gap-2">
                {secenekler.map((s) => (
                  <button
                    key={s}
                    onClick={() => setEmoji(s)}
                    className={`w-10 h-10 rounded-lg text-xl ${T.input} ${
                      emoji === s ? "ring-2 ring-sky-500" : ""
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
