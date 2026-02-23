export default function Beneficios() {
  return (
    <section className="bg-[#FDFBF7] py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Encabezado de la sección */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">
            ¿Qué logramos en la sesión?
          </h2>
          {/* Línea decorativa minimalista */}
          <div className="w-16 h-1 bg-[#8C9A81] mx-auto rounded-full opacity-60"></div>
        </div>
        
        {/* Cuadrícula de tarjetas con efectos premium */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Tarjeta 1 */}
          <div className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#8C9A81]/30">
            <div className="w-14 h-14 bg-[#F3EFE6] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="text-xl font-serif text-gray-900 mb-3">Libera cargas</h3>
            <p className="text-gray-600 leading-relaxed text-balance">
              Desbloquea energías estancadas y suelta el peso físico acumulado por el estrés y la rutina diaria.
            </p>
          </div>

          {/* Tarjeta 2 */}
          <div className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#8C9A81]/30">
            <div className="w-14 h-14 bg-[#F3EFE6] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="text-2xl">🌬️</span>
            </div>
            <h3 className="text-xl font-serif text-gray-900 mb-3">Afloja tensiones</h3>
            <p className="text-gray-600 leading-relaxed text-balance">
              Trabajamos sobre las contracturas profundas para devolverle la flexibilidad y ligereza a tu cuerpo.
            </p>
          </div>

          {/* Tarjeta 3 */}
          <div className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#8C9A81]/30">
            <div className="w-14 h-14 bg-[#F3EFE6] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="text-2xl">✨</span>
            </div>
            <h3 className="text-xl font-serif text-gray-900 mb-3">Ordena tu energía</h3>
            <p className="text-gray-600 leading-relaxed text-balance">
              Armoniza tu campo vital para que recuperes la claridad mental y reconectes con tu potencial interior.
            </p>
          </div>

          {/* Tarjeta 4 */}
          <div className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#8C9A81]/30">
            <div className="w-14 h-14 bg-[#F3EFE6] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="text-2xl">🧘‍♀️</span>
            </div>
            <h3 className="text-xl font-serif text-gray-900 mb-3">Devuelve la calma</h3>
            <p className="text-gray-600 leading-relaxed text-balance">
              Vuelve a tu eje natural, logrando un estado de profunda paz, seguridad y bienestar duradero.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}