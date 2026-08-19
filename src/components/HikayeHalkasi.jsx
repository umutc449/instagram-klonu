import Avatar from "./Avatar";

export default function HikayeHalkasi({ name, izlendi, kendi, size = 56, onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-full"
    >
      <div
        className={`rounded-full p-[2px] ${
          izlendi
            ? "bg-neutral-300 dark:bg-neutral-700"
            : "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600"
        }`}
      >
        <div className="rounded-full p-[2px] bg-white dark:bg-black">
          <Avatar name={name} size={size} />
        </div>
      </div>
      {kendi && (
        <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-sky-500 text-white text-sm leading-[18px] font-bold border-2 border-white dark:border-black">
          +
        </span>
      )}
    </button>
  );
}
