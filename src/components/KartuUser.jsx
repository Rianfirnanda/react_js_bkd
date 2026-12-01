import { useState } from 'react'
import Kartu from './Kartu'

const kolomInput = 'w-full rounded border border-gray-300 px-3 py-2 text-sm'

export default function KartuUser() {
  const [user, setUser] = useState({ nama: 'Rian Firnanda', email: 'rian@example.com' })

  const ubah = (kolom) => (e) => setUser({ ...user, [kolom]: e.target.value })

  return (
    <Kartu judul="Profil User">
      <p>
        <strong>Nama:</strong> {user.nama}
      </p>
      <p className="mb-4">
        <strong>Email:</strong> {user.email}
      </p>

      <label className="mb-3 block text-sm">
        <span className="mb-1 block">Nama</span>
        <input type="text" value={user.nama} onChange={ubah('nama')} className={kolomInput} />
      </label>

      <label className="block text-sm">
        <span className="mb-1 block">Email</span>
        <input type="email" value={user.email} onChange={ubah('email')} className={kolomInput} />
      </label>
    </Kartu>
  )
}
