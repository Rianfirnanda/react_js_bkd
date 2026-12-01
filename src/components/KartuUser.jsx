import { useState } from 'react'
import Kartu from './Kartu'

const kolomInput =
  'w-full rounded-xl border border-white/50 bg-white/40 px-3 py-2 text-sm outline-none backdrop-blur focus:ring-2 focus:ring-sky-400'

export default function KartuUser() {
  const [user, setUser] = useState({ nama: 'Rian Firnanda', email: 'rian@example.com' })

  const ubah = (kolom) => (e) => setUser({ ...user, [kolom]: e.target.value })

  return (
    <Kartu judul="Profil User">
      <div className="mb-4 rounded-2xl bg-white/30 px-4 py-3">
        <p className="font-semibold">{user.nama}</p>
        <p className="text-sm text-slate-600">{user.email}</p>
      </div>

      <div className="space-y-3">
        <label className="block text-sm">
          <span className="mb-1 block text-slate-600">Nama</span>
          <input type="text" value={user.nama} onChange={ubah('nama')} className={kolomInput} />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block text-slate-600">Email</span>
          <input type="email" value={user.email} onChange={ubah('email')} className={kolomInput} />
        </label>
      </div>
    </Kartu>
  )
}
