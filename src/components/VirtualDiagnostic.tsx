import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Smile, Frown, Zap, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import React from "react";

const moods = [
  { 
    icon: Smile, 
    label: "Feliz y activo", 
    color: "bg-secondary hover:bg-secondary-dark",
    textColor: "text-secondary-dark",
    response: "¡Excelente! Mantén la rutina de ejercicio y alimentación balanceada."
  },
  { 
    icon: Zap, 
    label: "Cansado o decaído", 
    color: "bg-accent/70 hover:bg-accent",
    textColor: "text-accent",
    response: "Puede necesitar descanso. Si persiste más de 2 días, agenda una consulta."
  },
  { 
    icon: Frown, 
    label: "Con molestias", 
    color: "bg-primary hover:bg-primary-dark",
    textColor: "text-primary",
    response: "Te recomendamos una evaluación. Nuestros veterinarios están disponibles."
  },
  { 
    icon: AlertCircle, 
    label: "Emergencia", 
    color: "bg-destructive hover:bg-destructive/90",
    textColor: "text-destructive",
    response: "¡Atención inmediata! Contacta nuestro servicio de urgencias 24/7."
  },
];

const VirtualDiagnostic = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-white via-primary-light/20 to-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Diagnóstico <span className="text-primary">Virtual</span> Inicial
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cuéntanos cómo se siente tu mascota y te daremos una orientación inmediata
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm border-2 border-primary/20 shadow-xl">
            <div className="text-center mb-8">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block text-6xl mb-4"
              >
                🤔
              </motion.div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2 font-pet">
                ¿Cómo se siente tu mascota hoy?
              </h3>
              <p className="text-muted-foreground">Selecciona el estado que mejor describe a tu peludo</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {moods.map((mood, index) => {
                const Icon = mood.icon;
                const isSelected = selectedMood === index;
                
                return (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedMood(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`${mood.color} text-white p-6 rounded-2xl transition-all duration-300 ${
                      isSelected ? 'ring-4 ring-offset-2 ring-primary' : ''
                    }`}
                  >
                    <Icon size={32} className="mx-auto mb-3" />
                    <p className="font-semibold text-sm">{mood.label}</p>
                  </motion.button>
                );
              })}
            </div>

            {selectedMood !== null && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-6 rounded-xl border-2 ${moods[selectedMood].color.replace('bg-', 'border-').replace('hover:', '')} bg-white`}
              >
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full ${moods[selectedMood].color} flex items-center justify-center`}>
                    {React.createElement(moods[selectedMood].icon, { 
                      size: 24, 
                      className: "text-white" 
                    })}
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-bold text-lg mb-2 ${moods[selectedMood].textColor}`}>
                      Recomendación
                    </h4>
                    <p className="text-foreground mb-4">
                      {moods[selectedMood].response}
                    </p>
                    <button className="px-6 py-2 bg-primary hover:bg-primary-dark text-white font-semibold rounded-full transition-all duration-300">
                      Agendar Consulta
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedMood === null && (
              <p className="text-center text-muted-foreground text-sm">
                💡 Este diagnóstico es orientativo. Para un diagnóstico preciso, visita nuestra clínica.
              </p>
            )}
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default VirtualDiagnostic;
