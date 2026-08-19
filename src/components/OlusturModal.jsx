import { useEffect, useRef, useState } from "react";
import { Upload, X } from "lucide-react";
import { useTema } from "../context/TemaContext";
import { gradyan } from "../utils/helpers";
import Avatar from "./Avatar";
import Poster from "./Poster";

const EMOJILER = ["🌄", "🐈", "🍜", "🎧", "🌊", "📷", "🚲", "🌵"];

export default function OlusturModal({ kapat, kaydet }) {
  const { T } = useTema();
  const [aciklama, setAciklama] = useState("");
  const [emoji, setEmoji] = useState("🌄");
  const [foto, setFoto] = useState(null); // { url, ad }
  const dosyaRef = useRef(null);

  // Seçilen dosyanın geçici URL'sini bileşen kapanınca serbest bırak.
  useEffect(() => () => foto && URL.revokeObjectURL(foto.url), [foto]);

  const dosyaSec = (e) => {
    const d = e.target.files?.[0];
    if (!d) return;
    if (!d.type.startsWith("image/")) {
      alert("Yalnızca resim dosyası seçebilirsin.");
      return;
    }
    setFoto({ url: URL.createObjectURL(d), ad: d.name });
  };

  const art = foto
    ? { foto: foto.url, alt: aciklama || foto.ad }
    : { bg: `bg-gradient-to-br ${gradyan(aciklama + emoji)}`, emoji };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" onClick={kapat}>
      <div
        className={`${T.panel} ${T.bg} w-full max-w-[720px] rounded-xl overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`flex items-center justify-between px-4 py-3 border-b ${T.border}`}>
          <button onClick={kapat} className="text-sm">İptal</button>
          <h2 className="text-base font-semibold">Yeni gönderi oluştur</h2>
          <button
            onClick={() => aciklama.trim() && kaydet(aciklama.trim(), art)}
            disabled={!aciklama.trim()}
            className="text-sm font-semibold text-sky-500 disabled:opacity-40"
          >
            Paylaş
          </button>
        </div>

        <div className="sm:flex">
          <div className="sm:w-1/2 relative">
            <Poster art={art} className="aspect-square" />
            {foto && (
              <button
                onClick={() => setFoto(null)}
                className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-1.5"
                aria-label="Fotoğrafı kaldır"
              >
                <X size={16} />
              </button>
            )}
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
              rows={4}
              placeholder="Bir açıklama yaz…"
              className="w-full bg-transparent text-sm outline-none resize-none"
            />
            <p className={`text-xs ${T.sub}`}>{aciklama.length}/2.200</p>

            <div>
              <button
                onClick={() => dosyaRef.current?.click()}
                className={`w-full flex items-center justify-center gap-2 rounded-lg border border-dashed ${T.border} py-3 text-sm ${T.hover}`}
              >
                <Upload size={18} />
                {foto ? "Başka fotoğraf seç" : "Bilgisayardan fotoğraf seç"}
              </button>
              <input
                ref={dosyaRef}
                type="file"
                accept="image/*"
                onChange={dosyaSec}
                className="hidden"
              />
              {foto && <p className={`text-xs ${T.sub} mt-2 truncate`}>{foto.ad}</p>}
            </div>

            {!foto && (
              <div>
                <p className="text-xs font-semibold mb-2">Ya da bir kapak emojisi seç</p>
                <div className="flex flex-wrap gap-2">
                  {EMOJILER.map((s) => (
                    <button
                      key={s}
                      onClick={() => setEmoji(s)}
                      className={`w-10 h-10 rounded-lg text-xl ${T.input} ${emoji === s ? "ring-2 ring-sky-500" : ""}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
