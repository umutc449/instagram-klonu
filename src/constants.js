import { Home, Search, Compass, Film, MessageCircle, Heart, Upload, LayoutGrid } from "lucide-react";

export const GRADIENTS = [
  "from-rose-400 to-orange-300",
  "from-sky-400 to-indigo-500",
  "from-emerald-400 to-teal-500",
  "from-fuchsia-500 to-purple-600",
  "from-amber-400 to-pink-500",
  "from-cyan-400 to-blue-600",
  "from-lime-400 to-emerald-600",
  "from-violet-500 to-rose-400",
];

export const MENU = [
  { id: "home", ad: "Ana sayfa", icon: Home },
  { id: "ara", ad: "Ara", icon: Search, panelMi: true },
  { id: "explore", ad: "Keşfet", icon: Compass },
  { id: "reels", ad: "Reels", icon: Film },
  { id: "mesaj", ad: "Mesajlar", icon: MessageCircle },
  { id: "bildirim", ad: "Bildirimler", icon: Heart, panelMi: true },
  { id: "olustur", ad: "Oluştur", icon: Upload },
  { id: "profil", ad: "Profil", icon: LayoutGrid },
];

export const MOBIL_MENU = [
  { id: "home", icon: Home },
  { id: "explore", icon: Search },
  { id: "reels", icon: Film },
  { id: "olustur", icon: Upload },
  { id: "profil", icon: LayoutGrid },
];

export const BILDIRIMLER = [
  { u: "elifkaya", t: "gönderini beğendi.", z: "2sa" },
  { u: "mert.dmr", t: "seni takip etmeye başladı.", z: "5sa" },
  { u: "kahve.durak", t: "bir yorumda senden bahsetti.", z: "1g" },
  { u: "zeynep_ada", t: "hikayeni yanıtladı.", z: "2g" },
];
