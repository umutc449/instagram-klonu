import { Compass, Menu, Sun, Moon } from "lucide-react";
import { useTema } from "../context/TemaContext";
import { MENU } from "../constants";

export default function SolMenu({ sayfa, panel, onSec }) {
  const { T, karanlik, setKaranlik } = useTema();
  const daraltilmis = panel !== null;

  return (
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
        {MENU.map((m) => {
          const Icon = m.icon;
          const aktif = sayfa === m.id || panel === m.id;
          return (
            <li key={m.id}>
              <button
                onClick={() => onSec(m)}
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
  );
}
