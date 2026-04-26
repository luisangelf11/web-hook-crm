import { Button } from "@base-ui/react/button";
import { Award, CheckCircle, Gem, Rocket, Zap } from "lucide-react";

export default function PricingCards() {
  const PLANS_CONFIG = [
    {
      id: "free",
      name: "Plan Free",
      price: "$0.00 / 30 días",
      description:
        "Ideal para digitalizar tu negocio y conocer la potencia de nuestra herramienta.",
      benefit: "Hasta 10 registros por módulo",
      icon: <Zap className="w-6 h-6 text-sky-500" />,
      featured: false,
    },
    {
      id: "silver",
      name: "Plan Silver",
      price: "$10.00 / mes",
      description:
        "Diseñado para el gestor que necesita un flujo constante de operaciones.",
      benefit: "Ventas ilimitadas e Inventario Pro",
      icon: <Award className="w-6 h-6 text-sky-600" />,
      featured: false,
    },
    {
      id: "gold",
      name: "Plan Gold",
      price: "$20.00 / mes",
      description:
        "La solución para el gestor que busca escalabilidad total y control de equipo.",
      benefit: "Capacidad Ilimitada y Módulos Pro",
      icon: <Rocket className="w-6 h-6 text-amber-500" />,
      featured: true,
    },
    {
      id: "diamond",
      name: "Plan Diamond",
      price: "$25.00 / mes",
      description:
        "El ecosistema completo. Máxima automatización y organización de eventos.",
      benefit: "Suite Completa Ilimitada",
      icon: <Gem className="w-6 h-6 text-indigo-500" />,
      featured: false,
    },
  ];
  
  return (
    <section className="py-24 bg-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">
          Escalas de Crecimiento
        </h2>
        <p className="text-slate-500 mt-4">
          Diseñadas para adaptarse al momento exacto de tu negocio.
        </p>
      </div>
      <div className="w-[95%] max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
        {PLANS_CONFIG.map((plan) => (
          <div
            key={plan.id}
            className={`relative flex flex-col items-center p-8 bg-white rounded-3xl border transition-all duration-300 hover:shadow-xl ${plan.featured ? "border-amber-400 shadow-lg scale-105 z-10" : "border-slate-100 shadow-sm"}`}
          >
            {plan.featured && (
              <span className="absolute -top-3 bg-amber-400 text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full tracking-tighter">
                Recomendado
              </span>
            )}
            <div className="mb-4 p-3 bg-slate-50 rounded-2xl">{plan.icon}</div>
            <h2 className="text-xl font-bold text-slate-900 mb-1">
              {plan.name}
            </h2>
            <span className="text-sm font-medium text-slate-400 mb-4 italic">
              {plan.price}
            </span>
            <p className="text-center text-sm text-slate-600 mb-6 leading-relaxed h-12">
              {plan.description}
            </p>
            <div className="w-full pt-6 border-t border-slate-50 mt-auto">
              <div className="flex items-center justify-center gap-2 mb-6">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  {plan.benefit}
                </span>
              </div>
              <a href="/register" className="w-full">
                <Button
                  className={`w-full py-6 rounded-xl font-bold transition-all cursor-pointer ${plan.featured ? "bg-amber-400 hover:bg-amber-500 text-white shadow-md shadow-amber-100" : "bg-slate-900 hover:bg-slate-800 text-white"}`}
                >
                  Seleccionar Plan
                </Button>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
