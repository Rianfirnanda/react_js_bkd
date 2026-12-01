import { useState } from 'react'
import Badge from './components/Badge'
import DaftarNama from './components/DaftarNama'
import Kartu from './components/Kartu'
import KartuUser from './components/KartuUser'
import Tombol from './components/Tombol'

const daftarNama = ['Rian', 'Firnanda', 'Irsyadani']

export default function App() {
  const [isLogin, setIsLogin] = useState(false)

  function tampilkanSapaan() {
    alert('hello react')
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8 text-gray-900">
      <main className="mx-auto max-w-xl space-y-4">
        <Kartu judul="Daftar Nama">
          <DaftarNama nama={daftarNama} />
        </Kartu>

        <Kartu judul="Tombol">
          <Tombol onClick={tampilkanSapaan}>Klik di sini</Tombol>
        </Kartu>

        <Kartu judul="Status Login">
          <div className="flex items-center gap-3">
            <Badge isLogin={isLogin} />
            <Tombol onClick={() => setIsLogin(!isLogin)}>{isLogin ? 'Keluar' : 'Masuk'}</Tombol>
          </div>
          {isLogin && <p className="mt-3 text-sm">Selamat datang kembali!</p>}
        </Kartu>

        <KartuUser />
      </main>
    </div>
  )
}
