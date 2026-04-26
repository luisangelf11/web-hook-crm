export default function CompareTable() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-12 text-slate-900">
          Tabla Comparativa de Capacidades
        </h2>
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white text-xs uppercase tracking-widest">
                <th className="p-5 font-bold">Módulos</th>
                <th className="p-5 font-bold">Plan Free</th>
                <th className="p-5 font-bold">Plan Silver</th>
                <th className="p-5 font-bold">Plan Gold</th>
                <th className="p-5 font-bold">Plan Diamond</th>
              </tr>
            </thead>
            <tbody className="text-sm text-slate-600 font-medium">
              <tr className="border-b border-slate-50">
                <td className="p-5 font-bold text-slate-900">Ventas</td>
                <td className="p-5 italic">100 registros</td>
                <td className="p-5 text-sky-600 font-bold">Ilimitado</td>
                <td className="p-5 text-sky-600 font-bold">Ilimitado</td>
                <td className="p-5 text-sky-600 font-bold">Ilimitado</td>
              </tr>
              <tr className="border-b border-slate-50">
                <td className="p-5 font-bold text-slate-900">Inventario</td>
                <td className="p-5 italic">10 registros</td>
                <td className="p-5 italic">200 registros</td>
                <td className="p-5 text-sky-600 font-bold">Ilimitado</td>
                <td className="p-5 text-sky-600 font-bold">Ilimitado</td>
              </tr>
              <tr className="border-b border-slate-50">
                <td className="p-5 font-bold text-slate-900">Clientes/otros</td>
                <td className="p-5 italic">10 registros</td>
                <td className="p-5 italic">100 registros</td>
                <td className="p-5 text-sky-600 font-bold">Ilimitado</td>
                <td className="p-5 text-sky-600 font-bold">Ilimitado</td>
              </tr>
              <tr>
                <td className="p-5 font-bold text-slate-900">Módulos Pro</td>
                <td className="p-5 text-slate-300">No incluidos</td>
                <td className="p-5 text-slate-300">No incluidos</td>
                <td className="p-5 font-bold">2 incluidos</td>
                <td className="p-5 font-bold text-indigo-600">
                  Todos incluidos
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
