import { Link } from "react-router-dom";
// --- PERBAIKAN: HAPUS BARIS INI ---
// import { ArrowLeft } from 'lucide-react'; 

export default function BlogPerusahaan() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Content - Konten Asli dengan Tampilan Baru */}
        <main className="space-y-12">
          {/* Header Section */}
          <header className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Blog Perusahaan
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Perusahaan Produksi & Penjualan Pakaian Pria
            </p>
            <div className="mt-6 flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-amber-500 mx-auto rounded-full"></div>
            </div>
          </header>

          {/* Tentang Perusahaan Section */}
          <section className="group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 rounded-3xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300">
            {/* Subtle Premium Border */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-700/20 via-transparent to-amber-700/20 p-[1px] -z-10">
              <div className="w-full h-full rounded-3xl bg-slate-900/90"></div>
            </div>
            <div className="relative z-10">
              <h2 className="text-2xl font-semibold mb-4 text-white">Tentang Perusahaan</h2>
              <p className="text-lg leading-relaxed text-slate-300">
                Perusahaan ini merupakan perusahaan produksi dan penjualan pakaian pria modern
                dan exclusive berbasis di Yogyakarta. Bermula dari kebutuhan fashion pria
                berkualitas premium, perusahaan ini memproduksi dan menjual pakaian pria dengan
                desain modern dan material premium melalui pemasaran online.
              </p>
            </div>
          </section>

          {/* Barang atau Jasa Section */}
          <section className="group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 rounded-3xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300">
            {/* Subtle Premium Border */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-700/20 via-transparent to-amber-700/20 p-[1px] -z-10">
              <div className="w-full h-full rounded-3xl bg-slate-900/90"></div>
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-semibold mb-4 text-white">Barang atau Jasa</h3>
              <p className="text-lg leading-relaxed text-slate-300">
                Produk utama kami adalah pakaian pria modern dan exclusive berkualitas premium.
                Seluruh produk dirancang untuk memenuhi kebutuhan gaya pria masa kini dengan
                kenyamanan dan kualitas terbaik.
              </p>
            </div>
          </section>

          {/* Example CTA - Tombol Kembali yang Diperindah */}
          <div className="text-center">
            <Link
              to="/"
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-slate-700 to-slate-600 text-white font-bold rounded-lg shadow-xl hover:shadow-2xl hover:from-slate-600 hover:to-slate-500 transition-all duration-300 transform hover:scale-105"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}