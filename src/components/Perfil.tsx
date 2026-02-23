import Image from "next/image";

export default function Perfil() {
  return (
    <section id="reservar" className="relative py-24 px-6 bg-[#FDFBF7] overflow-hidden">
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Columna de Imagen (Retrato Grande) */}
        <div className="relative h-[500px] md:h-[600px] w-full rounded-[40px] overflow-hidden shadow-2xl border-4 border-white group order-1 md:order-none">
          <Image 
  src="/cristina-retrato.jpg" 
  alt="María Cristina Spinelli - Terapeuta Holística" 
  fill 
  className="object-cover object-top transition-transform duration-700 group-hover:scale-105" 
/>
          {/* Gradiente sutil en la base para realzar la foto */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>

        {/* Columna de Texto y Botones */}
        <div className="flex flex-col justify-center order-2 md:order-none">
          
          <div className="mb-10">
            <p className="text-sm tracking-[0.2em] uppercase text-[#8C9A81] font-bold mb-4">
              Conoce a tu terapeuta
            </p>
            <h3 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
              María Cristina Spinelli
            </h3>
            
            {/* Bio Expandida (Más alma y conexión) */}
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                "Mi propósito es crear un espacio sagrado donde tu cuerpo pueda soltar sus cargas y tu alma volver a respirar."
              </p>
              <p>
                Con años de experiencia en terapias manuales y energéticas, divido mi tiempo llevando esta medicina de toque y presencia entre la cordillera (Esquel) y el mar (Comodoro Rivadavia). Cada sesión es un encuentro único diseñado para que recuperes tu propio eje.
              </p>
            </div>
          </div>

          {/* Caja de Reservas (El Embudo) */}
          <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100">
            <h4 className="text-xl font-serif text-gray-900 mb-6">
              Agenda tu espacio de calma
            </h4>
            
            <div className="flex flex-col space-y-4">
              {/* Botón Esquel */}
              <a 
                href="https://wa.me/5492945639374?text=Hola%20Mar%C3%ADa%20Cristina,%20quiero%20consultar%20disponibilidad%20para%20una%20sesi%C3%B3n%20en%20Esquel." 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group relative flex items-center justify-center w-full bg-[#8C9A81] hover:bg-[#7A886F] text-white font-medium py-4 px-6 rounded-2xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <span className="text-xl mr-3"></span>
                <span>Turnos en Esquel</span>
              </a>
              
              {/* Botón Comodoro */}
              <a 
                href="https://wa.me/5492945639374?text=Hola%20Mar%C3%ADa%20Cristina,%20quiero%20consultar%20disponibilidad%20para%20una%20sesi%C3%B3n%20en%20Comodoro%20Rivadavia." 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group relative flex items-center justify-center w-full bg-white border-2 border-[#8C9A81] text-[#8C9A81] hover:bg-[#FDFBF7] font-medium py-4 px-6 rounded-2xl transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              >
                <span className="text-xl mr-3"></span>
                <span>Turnos en Comodoro</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}