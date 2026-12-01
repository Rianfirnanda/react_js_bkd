export default function Kartu({ judul, children }) {
  return (
    <section className="rounded border border-gray-300 bg-white p-5">
      <h2 className="mb-3 text-lg font-semibold">{judul}</h2>
      {children}
    </section>
  )
}
