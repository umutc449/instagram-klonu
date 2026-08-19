import { Check, CheckCheck } from "lucide-react";
import { useTema } from "../../context/TemaContext";

export default function Balon({ m, okundu, sonBenim }) {
  const { T } = useTema();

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
