import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Heart, Sparkles, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroPets from "@/assets/hero-pets.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-light via-secondary/20 to-cream">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 text-primary/20"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Heart size={40} fill="currentColor" />
        </motion.div>
        
        <motion.div
          className="absolute bottom-32 right-20 text-secondary/20"
          animate={{
            y: [0, 20, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Sparkles size={50} />
        </motion.div>

        {/* Floating paw prints */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            🐾
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4">
                <span className="text-primary">PetCare</span> Plus
              </h1>
              
              <div className="h-20 md:h-16 text-2xl md:text-3xl font-pet text-secondary-dark">
                <TypeAnimation
                  sequence={[
                    'Cuidamos lo que más amas 💙',
                    2000,
                    'Tu mascota, nuestra prioridad 🐾',
                    2000,
                    'Salud y amor para tus peluditos ❤️',
                    2000,
                    'Siempre a tu lado 24/7 🏥',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg md:text-xl text-muted-foreground"
            >
              Servicios veterinarios de última generación con tecnología avanzada 
              y el toque humano que tu mascota necesita.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Agendar Cita
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-accent text-accent hover:bg-accent hover:text-white font-semibold px-8 py-6 text-lg rounded-full transition-all duration-300"
              >
                <Phone className="mr-2" size={20} />
                Emergencias 24/7
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex items-center gap-4 text-sm text-muted-foreground"
            >
              <div className="flex -space-x-2">
                {['🐕', '🐈', '🐇', '🐦'].map((emoji, i) => (
                  <div 
                    key={i} 
                    className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-lg border-2 border-white"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <span className="font-medium">+2,500 mascotas felices atendidas</span>
            </motion.div>
          </motion.div>

          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src={heroPets}
                alt="Perro y gato felices en veterinaria PetCare Plus"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </motion.div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 max-w-xs"
            >
              <div className="flex items-center gap-3">
                <div className="bg-accent/20 text-accent rounded-full p-3">
                  <Heart size={24} fill="currentColor" />
                </div>
                <div>
                  <p className="font-bold text-foreground">Atención Inmediata</p>
                  <p className="text-sm text-muted-foreground">Disponible 24/7</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
