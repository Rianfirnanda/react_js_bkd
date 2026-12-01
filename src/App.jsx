import { useEffect, useState } from 'react'
import Badge from './components/Badge'
import DaftarNama from './components/DaftarNama'
import Kartu from './components/Kartu'
import KartuUser from './components/KartuUser'
import Sapaan from './components/Sapaan'
import Tombol from './components/Tombol'

const daftarNama = ['Rian', 'Firnanda', 'Irsyadani']
const namaUser = 'Rian Firnanda'

export default function App() {
  const [isLogin, setIsLogin] = useState(false)

  useEffect(() => {
    document.title = 'Latihan React'
  }, [])

  function tampilkanSapaan() {
    alert('hello react')
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 text-gray-900 antialiased">
      <main className="mx-auto max-w-xl space-y-5">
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
          {isLogin && <p className="mt-4 text-sm text-gray-600">Selamat datang kembali!</p>}
        </Kartu>

        <KartuUser />

        <Kartu judul="Sapaan">
          <Sapaan nama={namaUser} />
        </Kartu>
      </main>
    </div>
  )
}
