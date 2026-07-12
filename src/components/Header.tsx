import { motion } from "framer-motion";
import { Code2, MapPin, Sparkles } from "lucide-react";

export const Header = () => (
  <motion.header
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-[2rem] border border-slate-200/80 bg-white/80 px-6 py-6 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.3)] backdrop-blur sm:px-8"
  >
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
          <Sparkles size={16} />
          Portafolio
        </div>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Jorge Alberto Ramírez Licon
        </h1>
        <p className="mt-2 text-lg font-medium text-slate-600">
          TSU en Desarrollo de Software Multiplataforma
        </p>
      </div>

      <div className="flex flex-wrap gap-3 text-sm text-slate-600">
        <a href="#proyectos" className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 transition hover:border-slate-300 hover:bg-slate-100">
          Proyectos
        </a>
        <a href="#sobre-mi" className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 transition hover:border-slate-300 hover:bg-slate-100">
          Sobre mí
        </a>
        <span className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
          <MapPin size={16} className="text-sky-600" />
          México
        </span>
        <span className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
          <Code2 size={16} className="text-sky-600" />
          Frontend · React
        </span>
      </div>
    </div>
  </motion.header>
);