export default function Poster({ art, className = "" }) {
  if (art.foto) {
    return (
      <div className={`relative w-full overflow-hidden ${className}`}>
        <img src={art.foto} alt={art.alt || ""} className="absolute inset-0 w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div className={`relative w-full ${art.bg} flex items-center justify-center overflow-hidden ${className}`}>
      <div className="absolute -left-16 -top-16 w-64 h-64 rounded-full bg-white/25 blur-3xl" />
      <div className="absolute -right-12 bottom-0 w-56 h-56 rounded-full bg-black/20 blur-3xl" />
      <span className="relative text-7xl sm:text-8xl drop-shadow-lg select-none">{art.emoji}</span>
    </div>
  );
}
