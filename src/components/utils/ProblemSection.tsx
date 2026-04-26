import { Button } from "@base-ui/react/button";
import { CheckCircle, Rocket, Stethoscope, Zap } from "lucide-react";

export default function ProblemSection() {
  const CHALLENGES = [
    {
      problem: "Agendas en papel y citas olvidadas.",
      solution:
        "Automatiza tus citas con el Módulo Pro de Agenda y recibe recordatorios.",
      icon: <Stethoscope className="w-6 h-6" />,
    },
    {
      problem: "Inventarios que nunca cuadran al final del día.",
      solution:
        "Carga masiva por chunks y control de stock en tiempo real con precisión total.",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      problem: "Información dispersa en chats de WhatsApp.",
      solution:
        "Centraliza cada cliente, borrador y venta en un solo centro de comando.",
      icon: <Rocket className="w-6 h-6" />,
    },
  ];
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-6">
              Gestionar tu negocio no debería ser{" "}
              <span className="text-rose-500 underline decoration-rose-200">
                un caos.
              </span>
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Sabemos que el día a día de un gestor es agotador. Hook CRM
              elimina la fricción operativa para que te enfoques en lo que
              realmente importa: **crecer.**
            </p>

            <div className="space-y-6">
              {CHALLENGES.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm"
                >
                  <div className="shrink-0 w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-rose-500 mb-1">
                      El problema: {item.problem}
                    </p>
                    <p className="text-sm text-slate-700 font-medium">
                      <span className="text-sky-600 font-bold">
                        La solución:
                      </span>{" "}
                      {item.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-sky-200/30 rounded-[40px] blur-2xl"></div>
            <div className="relative bg-white p-8 rounded-4xl border border-slate-100 shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                  <span className="text-slate-400 font-bold text-xs uppercase">
                    Estado Actual
                  </span>
                  <span className="px-3 py-1 bg-rose-50 text-rose-600 text-[10px] font-black rounded-full">
                    ESTRESANTE
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 w-[85%]"></div>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">
                    Tiempo perdido en tareas manuales
                  </span>
                </div>

                <div className="py-6 flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-sky-50 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-10 h-10 text-sky-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    ¿Listo para el cambio?
                  </h3>
                  <p className="text-sm text-slate-500 mt-2">
                    Únete a los gestores que recuperaron 10 horas semanales de
                    su tiempo.
                  </p>
                </div>

                <a href="/" className="block">
                  <Button className="w-full py-7 bg-sky-800 hover:bg-sky-900 text-white font-bold rounded-2xl shadow-lg shadow-sky-100 cursor-pointer">
                    Adquirir Hook CRM Ahora
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
