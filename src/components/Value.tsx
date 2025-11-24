import { Sparkles, TrendingUp, Heart } from 'lucide-react';
import { Link } from "react-router-dom";   // ⬅ WAJIB

export default function Value() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-amber-50 via-white to-amber-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-6 py-2 rounded-full font-semibold mb-6">
            <Sparkles className="w-5 h-5" />
            Solusi Kami
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Kami Hadir untuk <span className="text-amber-600">Menghidupkan Kembali</span> Properti Anda
          </h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl shadow-2xl p-8 md:p-16 text-white relative overflow-hidden">

            <div className="relative z-10">
              
              <div className="flex items-center justify-center mb-8">
                <div className="bg-amber-500/20 p-6 rounded-2xl">
                  <Heart className="w-16 h-16 text-amber-400" />
                </div>
              </div>

              <p className="text-2xl md:text-3xl font-bold text-center mb-6 leading-relaxed">
                Guest house bukan hanya bangunan.<br />
                Ia adalah <span className="text-amber-400">aset berharga</span> yang harus bernyawa, hidup, dan memberi pemasukan.
              </p>

              <div className="h-1 w-32 bg-amber-500 mx-auto my-8 rounded-full"></div>

              <p className="text-xl text-slate-300 text-center leading-relaxed max-w-3xl mx-auto">
                Dengan tim profesional, kami memastikan setiap sudut kembali rapi, bersih, terang, dan nyaman — sehingga tamu merasa seperti di rumah, dan Anda mendapatkan profit tanpa lelah.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">

                {/* TOMBOL YANG BISA MENGALIKAN */}
                <Link
                  to="/konsultasi"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl hover:scale-105"
                >
                  <TrendingUp className="w-5 h-5" />
                  Mulai Konsultasi Gratis
                </Link>

              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
