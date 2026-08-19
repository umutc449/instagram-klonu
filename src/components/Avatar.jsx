import { GRADIENTS } from "../constants";
import { hash, initials } from "../utils/helpers";

export default function Avatar({ name, size = 32, className = "" }) {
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
