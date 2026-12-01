export default function DaftarNama({ nama }) {
  return (
    <ul className="list-disc pl-5">
      {nama.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
