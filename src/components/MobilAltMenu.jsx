import { useTema } from "../context/TemaContext";
import { MOBIL_MENU } from "../constants";

export default function MobilAltMenu({ sayfa, onSec }) {
  const { T } = useTema();

  return (
    <nav
      className={`md:hidden fixed bottom-0 inset-x-0 z-30 flex items-center justify-around h-14 border-t ${T.border} ${T.panel}`}
    >
      {MOBIL_MENU.map((m) => {
        const Icon = m.icon;
        return (
          <button key={m.id} onClick={() => onSec(m.id)} className="p-2" aria-label={m.id}>
            <Icon size={26} strokeWidth={sayfa === m.id ? 2.5 : 1.8} />
          </button>
        );
      })}
    </nav>
  );
}
