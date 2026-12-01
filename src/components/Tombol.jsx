export default function Tombol({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="rounded-full bg-sky-500/90 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-sky-500/30 backdrop-blur-md transition hover:bg-sky-500 active:scale-95"
    >
      {children}
    </button>
  )
}
