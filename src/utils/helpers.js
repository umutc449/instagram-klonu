import { GRADIENTS } from "../constants";

export function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

export function initials(name) {
  return name.replace(/[^a-zA-Z0-9._]/g, "").slice(0, 2).toUpperCase();
}

export function sayi(n) {
  return n.toLocaleString("tr-TR");
}

export function gradyan(str) {
  return GRADIENTS[hash(str) % GRADIENTS.length];
}

export function saatSimdi() {
  return new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
}
