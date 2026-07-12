import { motion } from "framer-motion";
import { Header } from "./components/Header";
import { ProjectGrid } from "./components/ProjectGrid";
import { projects } from "./data/projects";

function App() {
  return (
    <div className="min-h-screen bg-transparent text-slate-800">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <Header />

        <main className="space-y-8">
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/85 p-6 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl md:p-8"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(217,70,239,0.16),_transparent_35%)]" />
            <div className="relative grid gap-6 md:grid-cols-[1.25fr_0.75fr]">
              <div className="max-w-2xl">
                <p className="mb-3 inline-flex rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
                  Portafolio digital · Frontend & UI
                </p>
                <h2 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                  Diseño de interfaces claras, modernas y memorables.
                </h2>
                <p className="mt-4 text-lg leading-8 text-slate-600">
                  Soy Jorge Alberto Ramírez Licon, desarrollador en formación con enfoque en React, TypeScript y diseño de experiencias digitales que se sienten fluidas y profesionales.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#proyectos"
                    className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-slate-700"
                  >
                    Ver proyectos
                  </a>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-slate-200 bg-slate-950 p-5 text-white shadow-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
                  Enfoque premium
                </p>
                <div className="mt-4 space-y-3 text-sm text-slate-300">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                    <p className="font-semibold text-white">Experiencia visual fuerte</p>
                    <p className="mt-1">Interfaces cuidadosamente jerarquizadas, con foco en la claridad y la emoción.</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                    <p className="font-semibold text-white">Exploración de contenido</p>
                    <p className="mt-1">Cada proyecto invita a profundizar con imágenes más grandes y una navegación elegante.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            id="sobre-mi"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-[0_20px_60px_-24px_rgba(15,23,42,0.35)] backdrop-blur md:p-8"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(14,165,233,0.12),_transparent_35%)]" />
            <div className="relative">
              <h3 className="text-2xl font-semibold text-slate-900">Sobre mí</h3>
              <p className="mt-3 max-w-3xl text-base leading-8 text-slate-600">
                Me enfoco en crear productos digitales que se vean bien, funcionen con naturalidad y transmitan confianza desde el primer segundo. Cada detalle cuenta para que la experiencia se sienta más viva, elegante y profesional.
              </p>
            </div>
          </motion.section>

          <section className="grid gap-4 md:grid-cols-3">
            {[
              { title: "React", text: "Interfaces reactivas, fluidas y escalables." },
              { title: "TypeScript", text: "Código más seguro y fácil de evolucionar." },
              { title: "UI/UX", text: "Diseño centrado en claridad, ritmo visual y recorrido del usuario." },
            ].map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -4, scale: 1.01 }}
                className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h4 className="text-lg font-semibold text-slate-900">{item.title}</h4>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p>
              </motion.div>
            ))}
          </section>

          <section id="proyectos" className="space-y-6">
            {projects.map((project) => (
              <ProjectGrid key={project.title} {...project} />
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;