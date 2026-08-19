import { X } from "lucide-react";
import { useTema } from "../context/TemaContext";
import { ONERILER } from "../data/mock";
import { BILDIRIMLER } from "../constants";
import Avatar from "./Avatar";

export default function KayanPanel({ panel, kapat }) {
  const { T } = useTema();

  return (
    <aside
      className={`hidden md:block w-[397px] shrink-0 border-r ${T.border} ${T.panel} sticky top-0 h-screen p-6 overflow-y-auto`}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">{panel === "ara" ? "Ara" : "Bildirimler"}</h2>
        <button onClick={kapat} className={`p-1 rounded ${T.hover}`} aria-label="Kapat">
          <X size={20} />
        </button>
      </div>

      {panel === "ara" ? (
        <>
          <input
            placeholder="Ara"
            className={`w-full rounded-lg px-4 py-2 text-sm outline-none ${T.input}`}
          />
          <p className="text-sm font-semibold mt-6 mb-3">Son aramalar</p>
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
          {BILDIRIMLER.map((b, i) => (
            <li key={i} className="flex items-center gap-3">
              <Avatar name={b.u} size={44} />
              <p className="text-sm flex-1">
                <span className="font-semibold">{b.u}</span> {b.t} <span className={T.sub}>{b.z}</span>
              </p>
              <button className="text-xs font-semibold bg-sky-500 text-white rounded-lg px-4 py-1.5">
                Takip et
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
