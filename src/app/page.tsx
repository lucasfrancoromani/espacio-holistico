import Hero from "@/components/Hero";
import Servicios from "@/components/Servicios";
import Perfil from "@/components/Perfil";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-[#4A4A4A]">
      <Hero />
      <Servicios />
      <Perfil />
      
      <footer className="text-center py-8 text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()} Espacio Alquímico Narayan. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
}