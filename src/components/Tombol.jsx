export default function Tombol({ children, onClick }) {
  return (
    <button onClick={onClick} className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">
      {children}
    </button>
  )
}
