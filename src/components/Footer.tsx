import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-primary via-primary-dark to-secondary text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-3xl font-bold font-pet">PetCare Plus</h3>
            <p className="text-white/80">
              Cuidamos lo que más amas con profesionalismo y dedicación desde el corazón.
            </p>
            <div className="flex gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <Twitter size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-xl font-bold mb-6">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={20} className="mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold">+57 312 2644682</p>
                  <p className="text-sm text-white/70">Disponible 24/7</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={20} className="mt-1 flex-shrink-0" />
                <div>
                  <p>info@petcareplus.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <div>
                  <p>Calle Principal #123</p>
                  <p className="text-sm text-white/70">Ciudad, País</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-xl font-bold mb-6">Horarios</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Clock size={20} />
                <div>
                  <p className="font-semibold">Lun - Vie</p>
                  <p className="text-sm text-white/70">8:00 AM - 8:00 PM</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={20} />
                <div>
                  <p className="font-semibold">Sábados</p>
                  <p className="text-sm text-white/70">9:00 AM - 6:00 PM</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={20} />
                <div>
                  <p className="font-semibold">Emergencias</p>
                  <p className="text-sm text-white/70">24/7 Siempre</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-xl font-bold mb-6">Servicios</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-accent transition-colors">Vacunación</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Cirugías</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Urgencias 24/7</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Peluquería Canina</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Consultas</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Adopciones</a></li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/80 mb-2">
            © 2025 Veterinaria PetCare Plus. Todos los derechos reservados.
          </p>
          <p className="text-sm text-white/60">
            Página diseñada por <span className="font-semibold text-accent">Clicka Studio</span> – 2025
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
