export default function DaftarNama({ nama }) {
  return (
    <ul className="divide-y divide-gray-100 rounded bg-white shadow">
      {nama.map((item) => (
        <li key={item} className="px-4 py-3">
          {item}
        </li>
      ))}
    </ul>
  )
}
