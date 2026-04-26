import { Button } from "@base-ui/react/button";

export default function HeaderSection() {
  return (
    <>
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/src/assets/logo-transparent.png"
              alt="Hook CRM Logo"
              className="h-12 w-0 sm:w-auto"
            />
            <span className="text-2xl font-black text-sky-800 tracking-tighter">
              Hook CRM
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="text-sm font-bold text-slate-600 hover:text-sky-800 transition-colors cursor-pointer"
            >
              Iniciar Sesión
            </a>
            <a href="/">
              <Button className="bg-sky-800 hover:bg-sky-900 text-white font-bold rounded-md p-2 cursor-pointer">
                Registrarse
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* --- HERO --- */}
      <section className="pt-40 pb-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1.5 bg-sky-50 text-sky-700 text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            La App para Gestores Únicos
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight mb-6">
            Tu centro de comando para{" "}
            <span className="text-sky-800">PYMES y Autónomos.</span>
          </h1>
          <p className="text-xl text-slate-500 mb-10 leading-relaxed max-w-2xl mx-auto">
            Hook CRM es una solución integral diseñada específicamente para el
            gestor independiente y el dueño de PYME.
          </p>
          <a href="/">
            <Button className="py-7 px-10 bg-sky-800 hover:bg-sky-900 text-white text-lg font-bold rounded-2xl shadow-xl shadow-sky-100 cursor-pointer">
              Comienza Gratis Ahora
            </Button>
          </a>
        </div>
      </section>
    </>
  );
}
