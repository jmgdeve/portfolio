import { useState, useEffect } from 'react';
export default function Navbar() {
  //state
  const [active, setActive] = useState(window.location.hash || "#about");

  useEffect(() => {
    const onHashChange = () => setActive(window.location.hash || "#about");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const links = [
    ['Sobre mí','#about'],
    ['Experiencia','#experience'],
    ['Proyectos','#projects'],
    ['Skills','#skills'],
    ['Certificaciones','#certifications'],
    ['Formación','#education'],
  ];

  return (
    <nav aria-label="Secciones principales" className="fixed top-0 left-0 w-full z-50 bg-gray-900/80 backdrop-blur-md border-b border-white/10 shadow transition">
      <ul className="mx-auto max-w-5xl flex justify-center gap-1 sm:gap-2 py-2 px-3">
        {links.map(([label, href]) => (
          <li key={href}>
            <a
              href={href}
              className={`group relative block rounded-lg px-3 py-2 text-sm transition
                ${active === href
                  ? "text-emerald-400 bg-white/10"
                  : "text-gray-200 hover:text-emerald-300 hover:bg-white/10"}
                focus:outline-none focus:ring-2 focus:ring-emerald-400/50`}
            >
              {label}
              <span className="pointer-events-none absolute inset-x-2 -bottom-1 h-[2px]
                origin-left scale-x-0 bg-emerald-400/80 transition group-hover:scale-x-100" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}