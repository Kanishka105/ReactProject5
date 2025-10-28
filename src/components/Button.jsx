import clsx from "clsx";

export default function Button({ label, active, onClick,disabled }) {
  return (
    <button
    disabled={disabled}
      onClick={onClick}
      className={clsx(
        "uppercase font-semibold  focus:ring text-xs whitespace-nowrap focus:ring-yellow-400",
        active === "yellow" && "bg-yellow-400 rounded-full   p-2 hover:bg-yellow-300 self-end xs:px-4 sm:px-6",
        active === "qty" && " px-2 py-1 rounded font-bold bg-yellow-100 "
      )}
    >
      {label}
    </button>
  );
}
