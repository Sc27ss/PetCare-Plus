import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Calendar, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import pet1 from "@/assets/adoption-pet1.jpg";
import pet2 from "@/assets/adoption-pet2.jpg";
import pet3 from "@/assets/adoption-pet3.jpg";

const pets = [
  {
    name: "Max",
    age: "8 meses",
    breed: "Mestizo",
    image: pet1,
    description: "Juguetón y muy cariñoso, busca un hogar lleno de amor",
  },
  {
    name: "Luna",
    age: "1 año",
    breed: "Gato Naranja",
    image: pet2,
    description: "Tranquila y elegante, perfecta para apartamentos",
  },
  {
    name: "Rocky",
    age: "2 años",
    breed: "Beagle",
    image: pet3,
    description: "Enérgico y leal, ideal para familias activas",
  },
];

const Adoptions = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-secondary/10 via-white to-accent/10">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="inline-block text-6xl mb-4"
          >
            🏠
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Encuentra tu <span className="text-accent">Mejor Amigo</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dale una segunda oportunidad a estas adorables mascotas que buscan un hogar
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {pets.map((pet, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden border-0 shadow-xl bg-white hover-lift">
                <div className="relative overflow-hidden">
                  <motion.img
                    src={pet.image}
                    alt={pet.name}
                    className="w-full h-80 object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end justify-center pb-6"
                  >
                    <Button 
                      size="lg"
                      className="bg-white text-primary hover:bg-primary hover:text-white font-bold rounded-full shadow-lg"
                    >
                      <Heart className="mr-2" size={20} />
                      Quiero Adoptarlo
                    </Button>
                  </motion.div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-foreground mb-2 font-pet">
                    {pet.name}
                  </h3>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{pet.age}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      <span>{pet.breed}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground">
                    {pet.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <div className="inline-block bg-accent/10 rounded-2xl p-8">
            <p className="text-lg text-foreground mb-4">
              <strong>¿Quieres adoptar?</strong> Nuestro equipo te guiará en todo el proceso
            </p>
            <Button 
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white font-semibold px-8 rounded-full"
            >
              Ver Más Mascotas
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Adoptions;
