export default function DaftarNama({ nama }) {
  return (
    <ul className="divide-y divide-white/40 overflow-hidden rounded-2xl bg-white/30">
      {nama.map((item) => (
        <li key={item} className="flex items-center gap-3 px-4 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/60 text-sm font-semibold text-indigo-600">
            {item[0]}
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}
