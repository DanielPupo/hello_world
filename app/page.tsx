import BoasVindas from "@/components/BoasVindas";
import Cartao from "@/components/Cartao";
import Titulo from "@/components/Titulo";

export default function Home() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center from-gray-900 via-gray-800 to-gray-950 relative overflow-hidden">
      {/* Efeito de círculos coloridos de fundo para criatividade */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-700 opacity-30 rounded-full blur-3xl -z-10 animate-pulse" style={{filter:'blur(120px)'}}></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 opacity-30 rounded-full blur-3xl -z-10 animate-pulse" style={{filter:'blur(120px)'}}></div>
      <section className="w-full max-w-2xl flex flex-col items-center gap-8 px-6 py-10 bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20">
        <Titulo
          titulo="Página Inicial"
          subtitulo="Texto do subtitulo"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          <BoasVindas nome="Daniel"/>
        </div>
        <div className="w-full flex justify-center">
          <Cartao />
        </div>
      </section>
    </main>
  );
}
