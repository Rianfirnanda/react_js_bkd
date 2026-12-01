export default function Kartu({ judul, children }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-base font-semibold text-gray-900">{judul}</h2>
      {children}
    </section>
  )
}
