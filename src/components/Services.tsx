import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Syringe, Scissors, Stethoscope, Activity, HeartPulse, Microscope } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import vaccinationImg from "@/assets/service-vaccination.jpg";
import surgeryImg from "@/assets/service-surgery.jpg";
import groomingImg from "@/assets/service-grooming.jpg";
import surgeryActualImg from "@/assets/service-surgery-actual.jpg";
import consultationImg from "@/assets/service-consultation.jpg";
import diagnosticsImg from "@/assets/service-diagnostics.jpg";

const services = [
  {
    icon: Syringe,
    title: "Vacunación",
    description: "Protege a tu mascota con nuestros planes completos de vacunación preventiva",
    image: vaccinationImg,
    gradient: "from-primary to-primary-dark",
  },
  {
    icon: HeartPulse,
    title: "Urgencias 24/7",
    description: "Atención inmediata cuando más lo necesitas, todos los días del año",
    image: surgeryImg,
    gradient: "from-accent to-accent/80",
  },
  {
    icon: Scissors,
    title: "Peluquería Canina",
    description: "Estética profesional para que tu peludo luzca radiante y saludable",
    image: groomingImg,
    gradient: "from-secondary to-secondary-dark",
  },
  {
    icon: Activity,
    title: "Cirugías",
    description: "Quirófano equipado con tecnología de última generación",
    image: surgeryActualImg,
    gradient: "from-primary-dark to-secondary",
  },
  {
    icon: Stethoscope,
    title: "Consulta General",
    description: "Evaluación completa del estado de salud de tu mascota",
    image: consultationImg,
    gradient: "from-secondary to-accent/60",
  },
  {
    icon: Microscope,
    title: "Diagnósticos",
    description: "Laboratorio propio para análisis y resultados inmediatos",
    image: diagnosticsImg,
    gradient: "from-accent/70 to-primary",
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-cream via-white to-primary-light/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Servicios <span className="text-primary">Inteligentes</span> PetCare
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cuidado integral con tecnología avanzada y el amor que tu mascota merece
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="group relative overflow-hidden hover-lift border-0 shadow-lg bg-white h-full">
                  {service.image && (
                    <div className="relative h-48 overflow-hidden">
                      <motion.img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} opacity-60 group-hover:opacity-40 transition-opacity duration-300`}></div>
                    </div>
                  )}
                  
                  <CardHeader className="relative">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                      transition={{ duration: 0.5 }}
                      className={`absolute -top-8 left-6 w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg`}
                    >
                      <Icon size={28} className="text-white" />
                    </motion.div>
                    
                    <CardTitle className="text-2xl mt-8 text-foreground group-hover:text-primary transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-base text-muted-foreground">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground mb-4">¿No encuentras lo que buscas?</p>
          <button className="px-8 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl">
            Ver Todos los Servicios
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
