import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectCard } from "./ProjectCard";

type ProjectGridProps = {
  title: string;
  description: string;
  images: string[];
  stack: string[];
};

export const ProjectGrid = ({ title, description, images, stack }: ProjectGridProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];

  const goToPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.25)] sm:p-8">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h3 className="text-2xl font-semibold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {stack.map((item) => (
            <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-3 sm:p-4">
        <div className="relative mb-4 overflow-hidden rounded-[1.2rem]">
          <ProjectCard img={activeImage} alt={`${title} vista ${activeIndex + 1}`} className="min-h-[360px]" />

          <button
            type="button"
            onClick={goToPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-slate-950/50 p-2 text-white backdrop-blur transition hover:bg-slate-950/70"
            aria-label="Imagen anterior"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={goToNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-slate-950/50 p-2 text-white backdrop-blur transition hover:bg-slate-950/70"
            aria-label="Imagen siguiente"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {images.map((_, index) => (
            <button
              key={`${title}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition ${activeIndex === index ? "w-8 bg-slate-900" : "w-2.5 bg-slate-300"}`}
              aria-label={`Ver imagen ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};