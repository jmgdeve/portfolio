import Navbar from './components/Navbar.jsx'
import Skill from './components/Skill.jsx'
import './App.css'
import { useState, useEffect } from 'react'

function App() {
  const [contactOpen, setContactOpen] = useState(false)

  useEffect(() => {
    if (!contactOpen) return
    const onKeyDown = (e) => e.key === 'Escape' && setContactOpen(false)
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [contactOpen])

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 font-sans text-base">

      {/* NAVBAR */}
      <Navbar />

      {/* Panel de contacto (modal) */}
      {contactOpen && (
        <div
          id="contact-panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-title"
          className="fixed inset-0 z-[60] flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-black/60" onClick={() => setContactOpen(false)} />
          <div className="relative mx-4 w-full max-w-sm rounded-2xl border border-white/10 bg-gray-900 p-6 shadow-2xl">
            <button
              onClick={() => setContactOpen(false)}
              aria-label="Cerrar"
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-200"
            >
              {/* X */}
              <svg xmlns="http://www.w3.org/2000/svg" className="size-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 10-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
            </button>

            <h3 id="contact-title" className="text-lg font-semibold text-gray-100 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="size-5 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M1.5 8.67V18A2.25 2.25 0 003.75 20.25h16.5A2.25 2.25 0 0022.5 18V8.67l-9.3 5.58a2.25 2.25 0 01-2.4 0L1.5 8.67z" />
                <path d="M22.5 6.75v-.375A2.25 2.25 0 0020.25 4.125H3.75A2.25 2.25 0 001.5 6.375V6.75l9.9 5.94a.75.75 0 00.8 0l10.3-5.94z" />
              </svg>
              Contacto
            </h3>

            <p className="mt-3 text-gray-300">Escríbeme o llámame:</p>

            <div className="mt-4 space-y-2">
              <a
                href="mailto:jmgprogramador@gmail.com"
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-200 hover:bg-white/10"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M1.5 8.67V18A2.25 2.25 0 003.75 20.25h16.5A2.25 2.25 0 0022.5 18V8.67l-9.3 5.58a2.25 2.25 0 01-2.4 0L1.5 8.67z" />
                  <path d="M22.5 6.75v-.375A2.25 2.25 0 0020.25 4.125H3.75A2.25 2.25 0 001.5 6.375V6.75l9.9 5.94a.75.75 0 00.8 0l10.3-5.94z" />
                </svg>
                <span>jmgprogramador@gmail.com</span>
              </a>

              <a
                href="tel:+34629671843"
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-200 hover:bg-white/10"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="size-4 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2.25 3.75A1.5 1.5 0 013.75 2.25h2.5c.69 0 1.28.47 1.43 1.14l.7 3.14a1.5 1.5 0 01-.43 1.44l-1.6 1.6a15.75 15.75 0 007.33 7.33l1.6-1.6a1.5 1.5 0 011.44-.43l3.14.7c.67.15 1.14.74 1.14 1.43v2.5a1.5 1.5 0 01-1.5 1.5H18A17.25 17.25 0 012.25 6V3.75z" />
                </svg>
                <span>+34 629 671 843</span>
              </a>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setContactOpen(false)}
                className="rounded-full bg-emerald-500 px-4 py-2 text-emerald-950 hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/60"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN */}
      <main className="mx-auto max-w-5xl px-6 lg:px-8 flex-1">
        {/* HERO */}
        <section id="about" className="py-16 md:py-24 flex flex-col items-center text-center">
          <div className="mx-auto size-24 rounded-full ring-2 ring-emerald-400/40 ring-offset-2 ring-offset-gray-900 grid place-content-center mb-8 bg-gray-800">
            <span className="text-4xl font-bold text-emerald-400">JMG</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-100">
            ¡Hola! Soy Javier Muñoz
          </h1>
          <h2 className="text-2xl font-semibold mt-2 text-gray-400">Desarrollador Full Stack</h2>
          <p className="mt-4 max-w-2xl text-gray-400">
            Desarrollador full-stack formado en DAW (2023/2025). He construido APIs REST y frontends SPA con stacks diferentes (Laravel/Spring Boot y React/Angular) y he trabajado con queues para automatizar procesos, integración entre apps y Docker para entornos reproducibles. Vengo de la psicología clínica (3 años), lo que me aporta hailidades transversales como comunicación clara y trabajo en equipo. Busco mi primer rol junior en backend, frontend o full-stack.</p>
          <button
            type="button"
            onClick={() => setContactOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={contactOpen}
            aria-controls="contact-panel"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 font-medium text-emerald-950 hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/60 focus:ring-offset-1 focus:ring-offset-gray-900 transition"
          >
            Contáctame
            <svg xmlns="http://www.w3.org/2000/svg" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h16v16H4V4zm0 0l8 8m8-8l-8 8" />
            </svg>
          </button>
        </section>

        {/* EXPERIENCIA LABORAL */}
        <section id="experience" className="py-16 md:py-24 scroll-mt-24">
          <h2 className="text-3xl font-bold mb-10 text-gray-100 text-center tracking-tight flex items-center justify-center gap-2">
            {/* Icono */}
            <svg xmlns="http://www.w3.org/2000/svg" className="size-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2a4 4 0 018 0v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Experiencia laboral
          </h2>
          <article className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl transition hover:-translate-y-1 hover:shadow-2xl p-6 max-w-3xl mx-auto">
            <ul className="mt-4 list-disc list-inside space-y-2 text-left text-sm marker:text-emerald-400 text-gray-200">
              <li>
                <span className="font-semibold">Prácticas en Getecom (Enero 2025 - Marzo 2025):</span>
                <ul className="mt-3 space-y-2 text-sm text-gray-300">
                  <li>• Implementación de endpoints REST y lógica de negocio en Laravel; interfaces en React.</li>
                  <li>• Automatización y sincronización entre aplicaciones con queues.</li>
                  <li>• Entornos reproducibles con Docker y flujo colaborativo con Git.</li>
                </ul>

              </li>
              <li>
                <span className="font-semibold">Psicólogo-neuropsicólogo autónomo (2022 - Actualidad):</span>
                <ul className="mt-3 space-y-2 text-sm text-gray-300">
                  <li>• Comunicación con cliente, toma de requisitos y documentación clara.</li>
                  <li>• Gestión del tiempo y trabajo multidisciplinar (habilidades transferibles).</li>

                </ul>
              </li>
            </ul>
          </article>
        </section>

        {/* PORTFOLIO */}
        <section id="projects" className="py-16 md:py-24 scroll-mt-24">
          <h2 className="text-3xl font-bold mb-10 text-gray-100 text-center tracking-tight flex items-center justify-center gap-2">
            {/* Icono */}
            <svg xmlns="http://www.w3.org/2000/svg" className="size-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Portfolio de Proyectos
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl transition hover:-translate-y-1 hover:shadow-2xl p-6">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-100">CourseShop</h3>
                <p className="mt-2 text-sm text-gray-400">E-commerce de cursos online.</p>
                <div className="mt-4 text-xs text-gray-500">Stack: React · Laravel · MySQL</div>
                <ul className="mt-3 space-y-1 text-sm text-gray-300">
                  <li>• Auth por token con roles y middleware; control de permisos y rutas.</li>
                  <li>• Validación de datos y API REST con controladores/Eloquent; manejo de errores.</li>
                  <li>• Integración con React (Context) para estado global; Vite para build/Dev.</li>
                </ul>
                <div className="mt-4 flex gap-3">
                  <a href="https://github.com/jmgdeve/CourseShop" target="_blank" className="text-emerald-400 hover:text-emerald-300 text-sm underline">Código</a>

                </div>
              </div>
            </article>
            <article className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl transition hover:-translate-y-1 hover:shadow-2xl p-6">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-100">Library</h3>
                <p className="mt-2 text-sm text-gray-400">Gestión de biblioteca digital.</p>
                <div className="mt-4 text-xs text-gray-500">Stack: Angular · Spring Boot · MySQL</div>
                <ul className="mt-3 space-y-1 text-sm text-gray-300">
                  <li>•	Monorepo front/back: Angular + Spring Boot; orquestación con docker-compose.</li>
                  <li>• API REST con JPA/Hibernate y validaciones; seguridad por token; interceptores/guards en Angular.</li>
                  <li>•	CRUD de libros/usuarios/anotaciones; relaciones y consultas en MySQL.</li>
                </ul>
                <div className="mt-4 flex gap-3">
                  <a href="https://github.com/jmgdeve/Library" target="_blank" className="text-emerald-400 hover:text-emerald-300 text-sm underline">Código</a>

                </div>
              </div>
            </article>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-16 md:py-24 scroll-mt-24">
          <h2 className="text-3xl font-bold mb-10 text-gray-100 text-center tracking-tight flex items-center justify-center gap-2">
            {/* Icono */}
            <svg xmlns="http://www.w3.org/2000/svg" className="size-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 01-8 0" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Skills
          </h2>
          <ul className="flex flex-wrap justify-center gap-3">


            <Skill name="React" details={["Componentes funcionales", "Hooks", "Context API", "React Router"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
            <Skill name="Laravel" details={["Eloquent ORM", "Rutas y controladores", "Autenticación", "APIs REST"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
            <Skill name="Spring Boot" details={["REST APIs", "JPA/Hibernate", "Spring Security", "Testing"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
            <Skill name="Angular" details={["Componentes", "Servicios", "RxJS", "Routing"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
            <Skill name="Docker" details={["Docker Compose", "Imágenes personalizadas", "Despliegue local"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
            <Skill name="MySQL" details={["Modelado de datos", "Consultas SQL", "Índices", "Relaciones"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
            <Skill name="Git" details={["Branching", "GitLab", "GitHub", "Merge/Rebase", "Pull Requests"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
            <Skill name="HTML" details={["Semántica", "Accesibilidad", "SEO básico"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
            <Skill name="CSS" details={["Flexbox", "Grid", "Responsive", "Tailwind CSS"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
            <Skill name="JavaScript" details={["ES6+", "Funciones flecha", "Promesas", "Fetch API"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
            <Skill name="TypeScript" details={["Tipos", "Interfaces", "Genéricos", "Integración con React"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />


          </ul>
        </section>

        {/* FORMACIÓN */}
        <section id="education" className="py-16 md:py-24 scroll-mt-24">
          <h2 className="text-3xl font-bold mb-6 text-gray-100 text-center tracking-tight flex items-center justify-center gap-2">
            {/* Icono */}
            <svg xmlns="http://www.w3.org/2000/svg" className="size-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422A12.083 12.083 0 0112 21.5a12.083 12.083 0 01-6.16-10.922L12 14z" />
            </svg>
            Formación
          </h2>
          <div className="grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
            {/* Técnico superior */}
            <article className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl transition hover:-translate-y-1 hover:shadow-2xl p-6">
              <p className="font-semibold text-emerald-400 mb-2">
                Técnico superior en Desarrollo de aplicaciones web (2023-2025)
              </p>
              <p className="mb-2 text-gray-100">Instituto de formación profesional Nebrija</p>
              <ul className="list-disc list-inside space-y-1 text-left text-sm marker:text-emerald-400 text-gray-300">
                <li>Desarrollo de aplicaciones web completas con Spring Boot, Laravel, Angular y React.</li>
                <li>Creación de APIs REST, lógica de negocio y controladores en back-end.</li>
                <li>Desarrollo de interfaces dinámicas y diseño responsive.</li>
                <li>Trabajo con MySQL y bases de datos no relacionales.</li>
                <li>Contenerización y despliegue con Docker.</li>
                <li>Uso de herramientas de control de versiones como Git.</li>
                <li>Integración de proyectos bajo arquitectura MVC.</li>
              </ul>
            </article>
            {/* Formación en Psicología */}
            <article className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl transition hover:-translate-y-1 hover:shadow-2xl p-6">
              <p className="font-semibold text-emerald-400 mb-2">Máster en Neuropsicología Clínica</p>
              <p className="mb-2 text-gray-100">Universidad Internacional de La Rioja</p>
              <hr className="my-4 border-white/10" />
              <p className="font-semibold text-emerald-400 mb-2">Grado en Psicología | Máster General Sanitario</p>
              <p className="mb-2 text-gray-100">Universidad Francisco de Vitoria</p>
            </article>
          </div>
        </section>



        {/* FOOTER */}
        <footer className="mt-24 border-t border-white/10 py-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Javier Muñoz Gallego —{' '}
          <a className="hover:text-gray-300" href="mailto:jmgprogramador@gmail.com">Email</a> ·{' '}
          <a className="hover:text-gray-300" href="https://www.linkedin.com/in/javier-muñoz-gallego-942208185" target="_blank" rel="noopener noreferrer">LinkedIn</a> ·{' '}
          <a className="hover:text-gray-300" href="https://github.com/jmgdeve" target="_blank" rel="noopener noreferrer">GitHub</a>
        </footer>
      </main>
    </div>

  )
}

export default App
