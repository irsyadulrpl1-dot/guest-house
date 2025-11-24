import { TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

export default function ReviveProperty() {
  return (
    <section className="min-h-screen py-24 bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 text-white px-6">
      <div className="max-w-4xl mx-auto text-center">
        
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Hidupkan Kembali Properti Anda
        </h1>

        <p className="text-xl text-slate-300 mb-10">
          Kami siap membantu Anda mengubah guest house yang kosong menjadi 
          aset produktif dengan tingkat hunian yang stabil.
        </p>

        <div className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700 shadow-xl text-left">
          <h2 className="text-2xl font-bold text-amber-400 mb-4">
            Apa Yang Kami Lakukan?
          </h2>
          <ul className="space-y-4 text-slate-300">
            <li>• Optimasi performa dan strategi harga</li>
            <li>• Manajemen tamu & pemeliharaan properti</li>
            <li>• Listing profesional di platform besar</li>
            <li>• Peningkatan rating & ulasan</li>
            <li>• Laporan performa transparan setiap bulan</li>
          </ul>
        </div>

        <div className="mt-10">
          <Link to="/schedule-survey">
            <button className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-8 py-4 rounded-xl flex items-center gap-3 mx-auto transition-all hover:scale-105 shadow-xl">
              <TrendingUp className="w-6 h-6" />
              Jadwalkan Survey Gratis
            </button>
          </Link>
        </div>

        <p className="text-slate-400 mt-10">
          Survey tidak berkomitmen dan sepenuhnya gratis.
        </p>
      </div>
    </section>
  );
}
