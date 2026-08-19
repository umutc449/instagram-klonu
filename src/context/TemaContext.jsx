import { createContext, useContext, useEffect, useMemo } from "react";
import { useKalici } from "../hooks/useKalici";

const TEMALAR = {
  karanlik: {
    bg: "bg-black text-white",
    sub: "text-neutral-400",
    border: "border-neutral-800",
    hover: "hover:bg-neutral-900",
    panel: "bg-black",
    input: "bg-neutral-800",
  },
  aydinlik: {
    bg: "bg-white text-neutral-900",
    sub: "text-neutral-500",
    border: "border-neutral-200",
    hover: "hover:bg-neutral-100",
    panel: "bg-white",
    input: "bg-neutral-100",
  },
};

const TemaContext = createContext(null);

export function TemaSaglayici({ children }) {
  const [karanlik, setKaranlik] = useKalici("ig:tema-karanlik", true);

  // Tailwind'in dark: varyantı için kök elemana sınıfı ekle.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", karanlik);
  }, [karanlik]);

  const deger = useMemo(
    () => ({ karanlik, setKaranlik, T: karanlik ? TEMALAR.karanlik : TEMALAR.aydinlik }),
    [karanlik, setKaranlik]
  );

  return <TemaContext.Provider value={deger}>{children}</TemaContext.Provider>;
}

/** Tema bilgisine props zinciri olmadan erişim. */
export function useTema() {
  const ctx = useContext(TemaContext);
  if (!ctx) throw new Error("useTema, TemaSaglayici içinde kullanılmalı.");
  return ctx;
}
