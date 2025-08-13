// App.jsx
import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="font-sans text-gray-900">
      <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Salud Integral</h1>
          <nav className="space-x-6 hidden md:flex">
            <a href="#servicios" className="hover:text-blue-600">Servicios</a>
            <a href="#nosotros" className="hover:text-blue-600">Nosotros</a>
            <a href="#contacto" className="hover:text-blue-600">Contacto</a>
          </nav>
          <a href="#contacto" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Agendar cita</a>
        </div>
      </header>
      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center bg-blue-900">
        <img
          src="https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg"
          alt="Médico"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="relative z-10 text-center text-white max-w-2xl px-4">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Cuidamos tu salud con pasión y tecnología
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mb-6 text-lg md:text-xl"
          >
            Atención médica personalizada y de calidad para toda la familia.
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-full font-semibold"
          >
            Reserva tu cita
          </motion.button>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Nuestros Servicios
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Consultas Médicas",
                img: "https://images.pexels.com/photos/7659565/pexels-photo-7659565.jpeg",
              },
              {
                title: "Análisis de Laboratorio",
                img: "https://images.pexels.com/photos/1350560/pexels-photo-1350560.jpeg",
              },
              {
                title: "Atención de Emergencias",
                img: "https://images.pexels.com/photos/28271058/pexels-photo-28271058.jpeg",
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                  <p className="text-gray-600">
                    Servicio profesional con atención humana y dedicada.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <section id="nosotros" className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
          <img src="https://images.pexels.com/photos/5214962/pexels-photo-5214962.jpeg" 
              alt="Equipo médico"
              className="rounded-4xl shadow-lg" />
          <div>
            <h3 className="text-3xl font-bold text-blue-700 mb-4">Sobre Nosotros</h3>
            <p className="text-gray-600 mb-4">
              En Salud Integral, contamos con un equipo multidisciplinario de profesionales dedicados 
              a brindarte el mejor cuidado posible, con calidez humana y excelencia médica.
            </p>
            <p className="text-gray-600">
              Nos enfocamos en la prevención, diagnóstico y tratamiento de enfermedades, siempre pensando en tu bienestar.
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Lo que dicen nuestros pacientes
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Juan Pérez",
                text: "La atención fue excelente, me sentí en buenas manos desde el primer momento.",
              },
              {
                name: "María López",
                text: "Instalaciones impecables y trato muy humano. Recomendado al 100%.",
              },
              {
                name: "Carlos Ramírez",
                text: "Diagnóstico rápido y preciso, además de un trato muy amable.",
              },
            ].map((testimony, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="bg-gray-50 rounded-xl p-6 shadow hover:shadow-lg transition-shadow"
              >
                <p className="text-gray-700 italic mb-4">
                  “{testimony.text}”
                </p>
                <p className="font-semibold text-gray-900">- {testimony.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* CONTACTO */}
      <section id="contacto" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Contáctanos
          </h2>
          <form className="max-w-lg mx-auto space-y-6">
            <input
              type="text"
              placeholder="Nombre"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-500"
            />
            <input
              type="email"
              placeholder="Correo electrónico"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-500"
            />
            <textarea
              placeholder="Mensaje"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-500"
              rows="4"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Enviar
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-blue-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Clínica SaludPlus</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-green-400">
              Facebook
            </a>
            <a href="#" className="hover:text-green-400">
              Instagram
            </a>
            <a href="#" className="hover:text-green-400">
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
