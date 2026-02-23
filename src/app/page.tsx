import Hero from "@/components/Hero";
import Beneficios from "@/components/Beneficios";
import Perfil from "@/components/Perfil";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-[#4A4A4A]">
      <Hero />
      <Beneficios />
      <Perfil />
      
      {/* Un footer sencillo para cerrar el diseño */}
      <footer className="text-center py-8 text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()} María Cristina Spinelli. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
}