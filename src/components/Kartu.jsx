export default function Kartu({ judul, children }) {
  return (
    <section className="rounded-3xl border border-white/50 bg-white/30 p-6 shadow-xl shadow-indigo-900/10 backdrop-blur-2xl">
      <h2 className="mb-4 text-xl font-semibold tracking-tight">{judul}</h2>
      {children}
    </section>
  )
}
