import {
  Award,
  Bus,
  Clapperboard,
  Scale,
  Scissors,
  ShoppingBag,
  Stethoscope,
  Utensils,
} from "lucide-react";

export default function RecomendationsSection() {
  const RECOMMENDATIONS = [
    {
      type: "Doctor / profesional de salud",
      icon: <Stethoscope size={18} />,
      need: "Citas + control total del consultorio",
      plan: "Diamond",
      reason: "Agenda (mo.citas) + gestión integral",
    },
    {
      type: "Abogado / consultor legal",
      icon: <Scale size={18} />,
      need: "Citas + borradores + seguimiento de casos",
      plan: "Diamond",
      reason: "Necesita agenda + documentación crítica",
    },
    {
      type: "Barbero / estilista",
      icon: <Scissors size={18} />,
      need: "Citas + clientes + ingresos diarios",
      plan: "Diamond",
      reason: "Las citas son el core del negocio",
    },
    {
      type: "Creador de contenido",
      icon: <Clapperboard size={18} />,
      need: "Ideas + colaboraciones + organización",
      plan: "Gold",
      reason: "Uso intensivo de borradores y gestión flexible",
    },
    {
      type: "Gestor de transporte",
      icon: <Bus size={18} />,
      need: "Operación + empleados + inventario",
      plan: "Gold",
      reason: "Control logístico completo",
    },
    {
      type: "Vendedor comida rápida",
      icon: <Utensils size={18} />,
      need: "Alto volumen de ventas + simplicidad",
      plan: "Silver",
      reason: "Ventas ilimitadas + bajo costo",
    },
    {
      type: "Emprendedor pequeño",
      icon: <ShoppingBag size={18} />,
      need: "Gestión básica en crecimiento",
      plan: "Silver",
      reason: "Buen balance costo/funcionalidad",
    },
  ];
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-3 text-sky-400">
          <Award className="text-sky-400" /> Recomendación de planes por tipo de
          negocio
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider">
                <th className="p-5 font-bold">Tipo de usuario / negocio</th>
                <th className="p-5 font-bold">Necesidad principal</th>
                <th className="p-5 font-bold">Plan recomendado</th>
                <th className="p-5 font-bold">Motivo clave</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {RECOMMENDATIONS.map((rec, i) => (
                <tr
                  key={i}
                  className="border-t border-slate-800 hover:bg-slate-800/30 transition-colors"
                >
                  <td className="p-5 flex items-center gap-3 font-medium text-slate-200">
                    <span className="p-2 bg-slate-800 rounded-lg text-sky-400">
                      {rec.icon}
                    </span>
                    {rec.type}
                  </td>
                  <td className="p-5 text-slate-400">{rec.need}</td>
                  <td className="p-5 font-bold text-sky-400">
                    {rec.plan === "Diamond"
                      ? "💎 Diamond"
                      : rec.plan === "Gold"
                        ? "🥇 Gold"
                        : "🟡 Silver"}
                  </td>
                  <td className="p-5 text-slate-400 italic">{rec.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
