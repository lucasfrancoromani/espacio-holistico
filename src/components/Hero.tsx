import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen w-full flex items-center justify-center overflow-hidden">
      
      {/* Capa 1: Imagen de fondo a pantalla completa */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/manos.jpg"
          alt="Sesión de sanación y masajes"
          fill
          className="object-cover object-center scale-105 animate-[pulse_20s_ease-in-out_infinite]"
          priority
        />
        {/* Capa 2: Filtro oscuro / Gradiente para legibilidad del texto */}
        <div className="absolute inset-0 bg-black/40 bg-gradient-to-b from-black/20 via-transparent to-[#2A2A2A]/90"></div>
      </div>

      {/* Capa 3: Contenido (Texto y Botón) */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center mt-10">
        
        {/* Hook */}
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/80 font-semibold mb-6 drop-shadow-md">
          Tu energía necesita volver a casa
        </span>

        {/* Título Principal */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-8 leading-tight drop-shadow-xl text-balance">
          Limpieza Energética <br className="hidden md:block" /> de Columna
        </h1>

        {/* Subtítulo */}
        <p className="text-lg md:text-xl text-white/90 font-light mb-12 max-w-2xl mx-auto text-balance drop-shadow-md">
          Un espacio inmersivo para liberar tensiones, armonizar tu cuerpo y recuperar tu estado de paz natural a través del Masaje Integral Holístico.
        </p>

        {/* Call to Action */}
        <a
          href="#reservar"
          className="group relative inline-flex items-center justify-center px-8 py-4 font-medium text-gray-900 transition-all duration-300 bg-white/95 backdrop-blur-sm rounded-full hover:bg-white hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
        >
          <span>Agendar mi sesión</span>
          <svg
            className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </a>
      </div>
      
    </section>
  );
}