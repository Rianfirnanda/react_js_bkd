export default function DaftarNama({ nama }) {
  return (
    <ul className="divide-y divide-gray-100">
      {nama.map((item) => (
        <li key={item} className="py-2 text-sm text-gray-700 first:pt-0 last:pb-0">
          {item}
        </li>
      ))}
    </ul>
  )
}
