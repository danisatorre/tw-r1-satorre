function Specs({ especificaciones }) {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold">Especificaciones técnicas</h2>
      <div className="mt-4 overflow-hidden rounded-xl border border-gray-200 bg-white">
        <table className="w-full text-left text-sm">
          <tbody>
            {especificaciones.map((espec) => (
              <tr key={espec.nombre} className="border-b border-gray-200 last:border-0 odd:bg-gray-50">
                <th scope="row" className="w-1/3 px-4 py-3 font-semibold sm:w-1/4">
                  {espec.nombre}
                </th>
                <td className="px-4 py-3 text-gray-700">{espec.valor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default Specs
