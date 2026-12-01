import DaftarNama from './components/DaftarNama'
import Tombol from './components/Tombol'

const daftarNama = ['Budi Santoso', 'Siti Aminah', 'Agus Pratama', 'Dewi Lestari', 'Rudi Hartono']

export default function App() {
  function tampilkanSapaan() {
    alert('hello react')
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-3 text-lg font-semibold">UKOMBKD</div>
      </header>

      <main className="mx-auto max-w-4xl space-y-8 px-4 py-8">
        <section>
          <h1 className="mb-3 text-2xl font-semibold">Daftar Nama</h1>
          <DaftarNama nama={daftarNama} />
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold">Tombol</h2>
          <Tombol onClick={tampilkanSapaan}>Klik di sini</Tombol>
        </section>
      </main>
    </div>
  )
}
