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
          <h2 className="text-2xl font-semibold mt-2 text-gray-400">QA Automation Engineer · Full Stack Developer</h2>
          <p className="mt-4 max-w-2xl text-gray-400">
            Ingeniero de Calidad (QA) con sólida base técnica en DAW y amplia capacidad analítica. Especializado en asegurar la robustez del software mediante la automatización de pruebas con Playwright y TypeScript, combinando una visión integral del desarrollo Full-Stack con un enfoque profundo en la experiencia del usuario.</p>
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
          <div className="grid gap-6 md:grid-cols-1 max-w-3xl mx-auto">
            {/* PROEDUCA */}
            <article className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl transition hover:-translate-y-1 hover:shadow-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-400">Actual</span>
                <span className="text-xs text-gray-500">2025 - Actualidad</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-100">PROEDUCA · QA Tester</h3>
              <ul className="mt-4 space-y-2 text-sm text-gray-300">
                <li>• <strong>Estrategia de Testing:</strong> Diseño y ejecución de Smoke Tests, pruebas de regresión y validación de APIs REST.</li>
                <li>• <strong>Calidad de Software:</strong> Colaboración en el ciclo de vida del desarrollo para la detección temprana de bugs (Shift-Left Testing) y ejecución de pruebas unitarias.</li>
                <li>• <strong>Formación Especializada:</strong> Participante en el programa Qualentum enfocado en metodologías avanzadas de QA automation y backend.</li>
                <li>• <strong>Stack tecnológico:</strong> Jira, Azure DevOps, Postman, Swagger, Playwright, TypeScript, Metodología Agile.</li>
              </ul>
            </article>

            {/* GETECOM */}
            <article className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl transition hover:-translate-y-1 hover:shadow-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center rounded-full bg-gray-500/20 px-3 py-1 text-xs font-medium text-gray-400">Prácticas</span>
                <span className="text-xs text-gray-500">2025</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-100">GETECOM · Full Stack Developer</h3>
              <ul className="mt-4 space-y-2 text-sm text-gray-300">
                <li>• Desarrollo y mantenimiento de servicios en Spring Boot (APIs REST, autenticación por Tokens JWT).</li>
                <li>• Automatización de procesos con Laravel (PHP) Queues, RabbitMQ y Redis (trabajo asíncrono, reintentos, scheduling).</li>
                <li>• Implementación de interfaces y componentes en React.</li>
                <li>• Diseño de modelos y consultas en MySQL y JPA (Spring Boot); despliegues con Docker.</li>
                <li>• Trabajo colaborativo con Git y metodología ágil; enfoque en código limpio y escalable.</li>
              </ul>
            </article>
          </div>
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
            {/* QA Automation - Sylius */}
            <article className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl transition hover:-translate-y-1 hover:shadow-2xl p-6">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-400">QA</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-100">QA Automation · Sylius E-commerce</h3>
                <p className="mt-2 text-sm text-gray-400">Framework de QA automation para e-commerce con principios SOLID.</p>
                <div className="mt-4 text-xs text-gray-500">Stack: TypeScript · Playwright · GitHub Actions · Docker</div>
                <ul className="mt-3 space-y-1 text-sm text-gray-300">
                  <li>• Tests críticos de negocio: precios, stock, seguridad y autorización API.</li>
                  <li>• CI/CD con Docker Compose, health checks y reportes automatizados.</li>
                  <li>• Framework de QA automation con principios SOLID.</li>
                </ul>
                <div className="mt-4 flex gap-3">
                  <a href="https://github.com/jmgdeve/Syliu_Qaautomation" target="_blank" className="text-emerald-400 hover:text-emerald-300 text-sm underline">Código</a>
                </div>
              </div>
            </article>

            {/* IA (RAG) */}
            <article className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl transition hover:-translate-y-1 hover:shadow-2xl p-6">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center rounded-full bg-purple-500/20 px-2 py-0.5 text-xs font-medium text-purple-400">IA</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-100">IA (RAG) · Manual de Psicología</h3>
                <p className="mt-2 text-sm text-gray-400">RAG alimentado con manual de psicología para consultas inteligentes.</p>
                <div className="mt-4 text-xs text-gray-500">Stack: React · Python · Postgres · Docker Compose · Ollama</div>
                <ul className="mt-3 space-y-1 text-sm text-gray-300">
                  <li>• Ingesta de datos con chunking por página y generación de embeddings (con validaciones).</li>
                  <li>• Búsqueda por similitud coseno, priorizando chunks por página.</li>
                  <li>• QA con respuesta con citas y métricas.</li>
                </ul>
                <div className="mt-4 flex gap-3">
                  <a href="https://github.com/jmgdeve/LLM_analisis_funcional" target="_blank" className="text-emerald-400 hover:text-emerald-300 text-sm underline">Código</a>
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
          <div className="space-y-6">
            {/* QA & Testing */}
            <div>
              <h3 className="text-sm font-medium text-emerald-400 mb-3 text-center">QA & Testing</h3>
              <ul className="flex flex-wrap justify-center gap-3">
                <Skill name="Playwright" details={["Automatización E2E", "API Testing", "Assertions", "Fixtures"]} className="bg-emerald-500/10 border border-emerald-500/30 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="Postman" details={["API Testing", "Collections", "Environments", "Assertions"]} className="bg-emerald-500/10 border border-emerald-500/30 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="Swagger" details={["API Documentation", "OpenAPI", "Testing"]} className="bg-emerald-500/10 border border-emerald-500/30 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
              </ul>
            </div>

            {/* Lenguajes */}
            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-3 text-center">Lenguajes</h3>
              <ul className="flex flex-wrap justify-center gap-3">
                <Skill name="JavaScript" details={["ES6+", "Funciones flecha", "Promesas", "Fetch API"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="TypeScript" details={["Tipos", "Interfaces", "Genéricos", "Integración con React"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="SQL" details={["Consultas", "Joins", "Índices", "Optimización"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="HTML" details={["Semántica", "Accesibilidad", "SEO básico"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="CSS" details={["Flexbox", "Grid", "Responsive", "Tailwind CSS"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
              </ul>
            </div>

            {/* Backend */}
            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-3 text-center">Back-end</h3>
              <ul className="flex flex-wrap justify-center gap-3">
                <Skill name="Laravel" details={["Eloquent ORM", "APIs REST", "Queues/Jobs", "Autenticación"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="Spring Boot" details={["REST APIs", "JPA/Hibernate", "Spring Security", "Testing"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
              </ul>
            </div>

            {/* Frontend */}
            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-3 text-center">Front-end</h3>
              <ul className="flex flex-wrap justify-center gap-3">
                <Skill name="React" details={["Componentes funcionales", "Hooks", "Context API", "React Router"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="Angular" details={["Componentes", "Servicios", "RxJS", "Routing"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="Vite" details={["Build tool", "HMR", "Optimización"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
              </ul>
            </div>

            {/* Bases de datos */}
            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-3 text-center">Bases de datos</h3>
              <ul className="flex flex-wrap justify-center gap-3">
                <Skill name="PostgreSQL" details={["Modelado de datos", "Consultas SQL", "Embeddings", "pgvector"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="MySQL" details={["Modelado de datos", "Consultas SQL", "Índices", "Relaciones"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
              </ul>
            </div>

            {/* IA / RAG */}
            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-3 text-center">IA / RAG</h3>
              <ul className="flex flex-wrap justify-center gap-3">
                <Skill name="Embeddings" details={["e5-multilingual", "Vectorización", "Similitud coseno"]} className="bg-purple-500/10 border border-purple-500/30 text-gray-100 hover:bg-purple-500/20 hover:text-purple-300" />
                <Skill name="Ollama" details={["Qwen2-7B-Instruct", "LLM local", "Inferencia"]} className="bg-purple-500/10 border border-purple-500/30 text-gray-100 hover:bg-purple-500/20 hover:text-purple-300" />
                <Skill name="RAG" details={["Retrieval Augmented Generation", "Chunking", "SSE"]} className="bg-purple-500/10 border border-purple-500/30 text-gray-100 hover:bg-purple-500/20 hover:text-purple-300" />
              </ul>
            </div>

            {/* Mensajería / Colas */}
            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-3 text-center">Mensajería / Colas</h3>
              <ul className="flex flex-wrap justify-center gap-3">
                <Skill name="RabbitMQ" details={["Message broker", "Queues", "Exchanges"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="Redis" details={["Cache", "Queues", "Pub/Sub"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="Laravel Queues" details={["Jobs", "Workers", "Scheduling", "Reintentos"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
              </ul>
            </div>

            {/* DevOps / Herramientas */}
            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-3 text-center">DevOps / Herramientas</h3>
              <ul className="flex flex-wrap justify-center gap-3">
                <Skill name="Docker" details={["Docker Compose", "Imágenes personalizadas", "Despliegue local"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="Git" details={["Branching", "GitLab", "GitHub", "Pull Requests"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="Azure DevOps" details={["Pipelines", "Boards", "Repos"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
                <Skill name="Jira" details={["Gestión de proyectos", "Sprints", "Backlog"]} className="bg-white/10 border border-white/10 text-gray-100 hover:bg-emerald-500/20 hover:text-emerald-300" />
              </ul>
            </div>
          </div>
        </section>

        {/* CERTIFICACIONES */}
        <section id="certifications" className="py-16 md:py-24 scroll-mt-24">
          <h2 className="text-3xl font-bold mb-10 text-gray-100 text-center tracking-tight flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="size-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Certificaciones
          </h2>
          <div className="max-w-3xl mx-auto">
            <article className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl transition hover:-translate-y-1 hover:shadow-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 size-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="size-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-100">The Complete ServiceNow System Administrator Course</h3>
                  <p className="text-sm text-gray-400">Curso de administrador de sistemas de ServiceNow</p>
                </div>
              </div>
            </article>
          </div>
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
