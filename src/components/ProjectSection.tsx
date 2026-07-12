import { motion } from "framer-motion";

export const ProjectSection = ({ title, images }: { title: string, images: string[] }) => (
  <section className="py-12">
    <h2 className="text-3xl font-bold mb-6 text-gray-800">{title}</h2>
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {images.map((img, index) => (
        <motion.div 
          key={index}
          whileHover={{ scale: 1.05, zIndex: 10 }}
          className="overflow-hidden rounded-lg shadow-lg"
        >
          <img src={img} alt={title} className="w-full h-auto object-cover" />
        </motion.div>
      ))}
    </div>
  </section>
);