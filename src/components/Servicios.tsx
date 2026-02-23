"use client";

import { useState } from "react";

// Nuestra "Base de datos" de servicios
const servicios = [
  {
    id: 1,
    icono: "✨",
    titulo: "Terapias Energéticas",
    resumen: "Limpieza de columna, Reiki, Tameana y armonización profunda.",
    detalle: "Sesiones individuales diseñadas para destrabar bloqueos, aliviar dolores físicos acumulados por el estrés y devolverle a tu cuerpo su vitalidad natural. Incluye Limpieza Energética de Columna Vertebral y Gemoterapia.",
  },
  {
    id: 2,
    icono: "📖",
    titulo: "Registros Akáshicos",
    resumen: "Canalización y guía espiritual para encontrar claridad.",
    detalle: "Una lectura profunda del alma. A través de la apertura de tus Registros Akáshicos, recibimos información y guía de tus maestros espirituales para destrabar patrones, entender tu presente y sanar desde el amor.",
  },
  {
    id: 3,
    icono: "🧘‍♀️",
    titulo: "Yoga y Movimiento",
    resumen: "Integral, Kundalini, Terapéutico y Prenatal.",
    detalle: "Clases regulares adaptadas a cada etapa de la vida. Un espacio para sostener tu bienestar en el tiempo, mejorar tu flexibilidad, reducir la ansiedad y aprender a respirar de forma consciente.",
  },
  {
    id: 4,
    icono: "🌙",
    titulo: "Sabiduría Femenina",
    resumen: "Rito del útero y meditación de respiración ovárica.",
    detalle: "Círculos y encuentros diseñados exclusivamente para mujeres. Un espacio seguro para sanar el linaje materno, reconectar con tu energía cíclica y abrazar tu poder creador.",
  },
  {
    id: 5,
    icono: "🌿",
    titulo: "Talleres Grupales",
    resumen: "Círculos de mantras, sahumo y liberación emocional.",
    detalle: "Encuentros transformadores en grupo donde trabajamos temáticas específicas: desde aprender a limpiar la energía de tus espacios con sahumos, hasta jornadas de liberación emocional y canto de mantras.",
  },
  {
    id: 6,
    icono: "🔮",
    titulo: "Bazar Holístico",
    resumen: "Amuletos, piedras, sprays áuricos y herramientas mágicas.",
    detalle: "Llevate la energía del espacio a tu casa. Contamos con una cuidada selección de amuletos intencionados, cristales, cuencos y sprays áuricos de limpieza para acompañar tu proceso diario.",
  }
];

export default function Servicios() {
  const [servicioActivo, setServicioActivo] = useState<any>(null);

  return (
    // Agregamos overflow-hidden para que las auras no se salgan de la sección
    <section id="servicios" className="bg-[#FDFBF7] py-24 px-6 relative overflow-hidden">
      
      {/* --- EFECTOS DE FONDO ANIMADOS (Esferas de energía) --- */}
      {/* Esfera Verde Superior */}
      <div className="absolute top-10 left-10 w-[400px] h-[400px] bg-[#8C9A81] rounded-full mix-blend-multiply filter blur-[90px] opacity-30 pointer-events-none animacion-flotar"></div>
      
      {/* Esfera Arena Inferior */}
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#D4C3A3] rounded-full mix-blend-multiply filter blur-[100px] opacity-30 pointer-events-none animacion-flotar-lento"></div>
      {/* -------------------------------------------------------- */}

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Encabezado */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.2em] uppercase text-[#8C9A81] font-bold mb-4">
            Espacio Alquímico Narayan
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">
            Nuestros Espacios de Sanación
          </h2>
          <div className="w-16 h-1 bg-[#8C9A81] mx-auto rounded-full opacity-60"></div>
        </div>
        
        {/* Grilla de Tarjetas (Sin cambios aquí) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicios.map((servicio) => (
            <div 
              key={servicio.id}
              onClick={() => setServicioActivo(servicio)}
              className="group cursor-pointer p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#8C9A81]/50 flex flex-col h-full"
            >
              <div className="w-14 h-14 bg-[#F3EFE6] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#8C9A81] group-hover:text-white transition-all duration-300">
                <span className="text-2xl">{servicio.icono}</span>
              </div>
              <h3 className="text-xl font-serif text-gray-900 mb-3">{servicio.titulo}</h3>
              <p className="text-gray-600 leading-relaxed text-sm mb-6 flex-grow">
                {servicio.resumen}
              </p>
              <div className="mt-auto text-[#8C9A81] text-sm font-semibold flex items-center group-hover:translate-x-2 transition-transform duration-300">
                Ver detalles <span className="ml-1">→</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* MODAL (Ventana Flotante) Y EFECTOS ANIMADOS */}
      {servicioActivo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* 1. Lluvia de Hojas (A prueba de balas usando iconos reales) */}
          <div className="fixed inset-0 z-[60] pointer-events-none overflow-hidden">
            {[...Array(12)].map((_, i) => (
              <div
                key={`hoja-${i}`}
                className="particula-magica text-2xl opacity-80" // Usamos texto en lugar de formas CSS
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 0.2}s`,
                  animationDuration: `${2 + Math.random() * 1.5}s`
                }}
              >
                🌿
              </div>
            ))}
            
            {/* 2. Lluvia de Destellos de Luz (Intactas, como te gustaron) */}
            {[...Array(12)].map((_, i) => (
              <div
                key={`luz-${i}`}
                className="particula-magica w-2 h-2 bg-white rounded-full shadow-[0_0_20px_6px_rgba(212,195,163,0.8)]"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 0.3}s`,
                  animationDuration: `${1.5 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>

          {/* Fondo oscuro con transición suave */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
            onClick={() => setServicioActivo(null)}
          ></div>
          
          {/* Caja del Modal */}
          <div className="relative z-[70] bg-white rounded-[2rem] shadow-[0_0_50px_rgba(140,154,129,0.3)] w-full max-w-lg p-8 md:p-10 animate-in zoom-in-95 duration-300">
            
            <button 
              onClick={() => setServicioActivo(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-800 transition-colors bg-gray-100 rounded-full p-1 hover:bg-gray-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>

            {/* Contenido del Modal */}
            <div className="w-16 h-16 bg-[#F3EFE6] rounded-full flex items-center justify-center mb-6">
              <span className="text-3xl">{servicioActivo.icono}</span>
            </div>
            <h3 className="text-3xl font-serif text-gray-900 mb-4">{servicioActivo.titulo}</h3>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              {servicioActivo.detalle}
            </p>

            <div className="space-y-3">
              <a 
                href={`https://wa.me/5492945639374?text=Hola%20Mar%C3%ADa%20Cristina,%20quiero%20consultar%20por%20${encodeURIComponent(servicioActivo.titulo)}%20en%20Esquel.`}
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center justify-center w-full bg-[#8C9A81] hover:bg-[#7A886F] text-white font-medium py-3 px-6 rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                📍 Consultar para Esquel
              </a>
              <a 
                href={`https://wa.me/5492945639374?text=Hola%20Mar%C3%ADa%20Cristina,%20quiero%20consultar%20por%20${encodeURIComponent(servicioActivo.titulo)}%20en%20Comodoro.`}
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center justify-center w-full bg-white border border-[#8C9A81] text-[#8C9A81] hover:bg-gray-50 font-medium py-3 px-6 rounded-xl transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
              >
                📍 Consultar para Comodoro
              </a>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}