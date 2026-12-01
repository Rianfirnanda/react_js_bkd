import DaftarNama from './components/DaftarNama'
import Kartu from './components/Kartu'
import Tombol from './components/Tombol'

const daftarNama = ['Rian', 'Firnanda', 'Irsyadani']

export default function App() {
  function tampilkanSapaan() {
    alert('hello react')
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-sky-200 via-indigo-200 to-pink-200 px-4 py-12 text-slate-800">
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-sky-400/50 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-fuchsia-400/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-96 w-96 rounded-full bg-cyan-300/50 blur-3xl" />

      <main className="relative mx-auto flex max-w-md flex-col gap-6">
        <Kartu judul="Daftar Nama">
          <DaftarNama nama={daftarNama} />
        </Kartu>

        <Kartu judul="Tombol">
          <Tombol onClick={tampilkanSapaan}>Klik di sini</Tombol>
        </Kartu>
      </main>
    </div>
  )
}
