export default function Badge({ isLogin }) {
  return (
    <span
      className={`rounded px-2 py-1 text-sm ${
        isLogin ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
      }`}
    >
      {isLogin ? 'Sudah Login' : 'Belum Login'}
    </span>
  )
}
