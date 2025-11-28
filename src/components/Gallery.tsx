import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import galleryImg from "@/assets/gallery-1.jpg";

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-white via-secondary/10 to-primary-light/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Mascotas <span className="text-secondary">Reales</span>, Historias Reales
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Momentos de alegría y salud que hemos compartido con nuestros pacientes
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-5xl mx-auto"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={galleryImg}
              alt="Collage de mascotas felices atendidas en PetCare Plus"
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent"></div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="absolute bottom-8 left-8 right-8 text-white"
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-2 font-pet">
                ¡Más de 2,500 sonrisas peludas! 🐾
              </h3>
              <p className="text-lg">Cada mascota es única y especial para nosotros</p>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <button className="px-8 py-3 bg-secondary hover:bg-secondary-dark text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl">
            Ver Más Fotos
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
