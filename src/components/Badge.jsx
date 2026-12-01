export default function Badge({ isLogin }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
        isLogin ? 'bg-green-50 text-green-700 ring-green-600/20' : 'bg-red-50 text-red-700 ring-red-600/20'
      }`}
    >
      {isLogin ? 'Sudah Login' : 'Belum Login'}
    </span>
  )
}
