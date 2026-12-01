import { useState } from 'react'
import Kartu from './Kartu'

const kolomInput =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20'

export default function KartuUser() {
  const [user, setUser] = useState({ nama: 'Rian Firnanda', email: 'rian@example.com' })

  const ubah = (kolom) => (e) => setUser({ ...user, [kolom]: e.target.value })

  return (
    <Kartu judul="Profil User">
      <dl className="mb-5 grid grid-cols-[4rem_1fr] gap-y-1 rounded-lg bg-gray-50 px-4 py-3 text-sm">
        <dt className="text-gray-500">Nama</dt>
        <dd className="font-medium text-gray-900">{user.nama}</dd>
        <dt className="text-gray-500">Email</dt>
        <dd className="font-medium text-gray-900">{user.email}</dd>
      </dl>

      <div className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-gray-700">Nama</span>
          <input
            type="text"
            value={user.nama}
            onChange={ubah('nama')}
            placeholder="Nama lengkap"
            className={kolomInput}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-gray-700">Email</span>
          <input
            type="email"
            value={user.email}
            onChange={ubah('email')}
            placeholder="nama@email.com"
            className={kolomInput}
          />
        </label>
      </div>
    </Kartu>
  )
}
