export default function Badge({ isLogin }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-medium ${
        isLogin ? 'bg-emerald-500/20 text-emerald-700' : 'bg-rose-500/20 text-rose-700'
      }`}
    >
      {isLogin ? 'Sudah Login' : 'Belum Login'}
    </span>
  )
}
