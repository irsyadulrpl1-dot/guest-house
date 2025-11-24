import { Check, TrendingUp } from 'lucide-react';
import { useNavigate } from "react-router-dom";

export default function Benefits() {
  const navigate = useNavigate();

  const benefits = [
    "Guest house kembali ramai dan terasa hidup",
    "Setiap ruangan kembali terawat dan bernilai",
    "Rating & ulasan naik → booking meningkat",
    "Tidak ada lagi kesan 'rumah kosong' yang menyeramkan",
    "Properti aman, bersih, dan menguntungkan",
    "Anda tinggal menerima laporan & profit"
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-green-100 text-green-700 px-6 py-2 rounded-full font-semibold mb-6">
              Keuntungan untuk Pemilik
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Dari Bangunan Sepi Menjadi{' '}
              <span className="text-green-600">Properti Hidup & Menghasilkan</span>
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Transformasi nyata yang bisa Anda rasakan dalam 30 hari pertama.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border border-slate-200">
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-500 transition-colors duration-300">
                    <Check className="w-5 h-5 text-green-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <p className="text-lg text-slate-700 leading-relaxed pt-0.5">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-slate-200">
              <button
                onClick={() => navigate("/benefits-detail")}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl hover:scale-105"
              >
                <TrendingUp className="w-5 h-5" />
                Mulai Transformasi Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
