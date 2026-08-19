import { useEffect, useState } from "react";

/**
 * useState ile aynı imza, ama değeri localStorage'a yazar.
 * Tarayıcı depolamayı engellerse (gizli sekme, iframe) sessizce
 * normal state gibi davranır — uygulama yine de çalışır.
 */
export function useKalici(anahtar, baslangic) {
  const [deger, setDeger] = useState(() => {
    try {
      const kayit = window.localStorage.getItem(anahtar);
      return kayit ? JSON.parse(kayit) : baslangic;
    } catch {
      return baslangic;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(anahtar, JSON.stringify(deger));
    } catch {
      /* depolama kapalı: yoksay */
    }
  }, [anahtar, deger]);

  return [deger, setDeger];
}
