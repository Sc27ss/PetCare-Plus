import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Heart, Users, Award, Clock } from "lucide-react";

const stats = [
  { 
    icon: Heart, 
    value: 2500, 
    suffix: "+", 
    label: "Mascotas Atendidas",
    color: "text-accent"
  },
  { 
    icon: Users, 
    value: 15, 
    suffix: "+", 
    label: "Especialistas",
    color: "text-primary"
  },
  { 
    icon: Award, 
    value: 12, 
    suffix: "", 
    label: "Años de Experiencia",
    color: "text-secondary"
  },
  { 
    icon: Clock, 
    value: 24, 
    suffix: "/7", 
    label: "Atención Continua",
    color: "text-accent"
  },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const StatsCounter = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-primary-light/30 via-white to-secondary/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nuestra <span className="text-primary">Historia</span> en Números
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cada número representa nuestro compromiso con el bienestar de tu mascota
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${stat.color} bg-opacity-10 mb-4`}
                >
                  <Icon size={32} className={stat.color} />
                </motion.div>
                
                <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                
                <p className="text-muted-foreground font-medium">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
