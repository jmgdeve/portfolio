import { useState } from "react";

export default function Skill({ name, details, className = "" }) {
  const [open, setOpen] = useState(false);

  return (
    <li
      className={`relative list-none transition-colors duration-200 ${className} rounded-xl px-5 py-2 font-medium cursor-pointer shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-400/60 ${open ? "z-10" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      tabIndex={0}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {name}
      {open && details && (
        <div className="absolute left-1/2 top-full mt-2 w-max min-w-[180px] -translate-x-1/2 rounded-xl bg-gray-900/95 border border-white/10 shadow-xl p-4 text-sm text-gray-200 z-20">
          <ul className="list-disc list-inside space-y-1 marker:text-emerald-400">
            {details.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}