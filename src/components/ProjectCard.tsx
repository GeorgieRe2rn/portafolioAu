import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useState } from "react";

type ProjectCardProps = {
  img: string;
  alt: string;
  className?: string;
};

const fallbackImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800' viewBox='0 0 1200 800'%3E%3Crect width='1200' height='800' fill='%23e2e8f0'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial, sans-serif' font-size='36' fill='%236b7280'%3EImagen no disponible%3C/text%3E%3C/svg%3E";

export const ProjectCard = ({ img, alt, className = "" }: ProjectCardProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <motion.article
        whileHover={{ scale: 1.03, y: -6, rotateX: 1, rotateY: -1 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        className={`group h-full overflow-hidden rounded-[1.35rem] border border-slate-200/80 bg-slate-50 shadow-[0_16px_45px_-24px_rgba(15,23,42,0.55)] ${className}`}
      >
        <div className="relative overflow-hidden">
          <img
            src={img}
            alt={alt}
            className="h-full min-h-56 w-full bg-white object-contain p-2 transition duration-500 group-hover:scale-[1.02]"
            onError={(event) => {
              event.currentTarget.src = fallbackImage;
            }}
          />
          <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100">
            <div>
              <p className="text-[11px] uppercase tracking-[0.35em] text-slate-200">Vista previa</p>
              <p className="text-sm font-semibold text-white">Explorar detalle</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedImage(img)}
              className="rounded-full border border-white/30 bg-white/15 p-2.5 text-white backdrop-blur transition hover:scale-105 hover:bg-white/25"
              aria-label="Ampliar imagen"
            >
              <Search size={16} />
            </button>
          </div>
        </div>
      </motion.article>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xl"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-6xl rounded-[1.5rem] border border-white/10 bg-slate-900/90 p-3 shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-slate-950/70 p-2 text-white transition hover:bg-slate-800"
                aria-label="Cerrar vista ampliada"
              >
                <X size={18} />
              </button>
              <img
                src={selectedImage}
                alt={alt}
                className="max-h-[80vh] w-full rounded-[1rem] object-contain"
                onError={(event) => {
                  event.currentTarget.src = fallbackImage;
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};