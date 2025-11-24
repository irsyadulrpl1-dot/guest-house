import { Home, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-6 py-2 mb-8">
            <Home className="w-5 h-5 text-amber-400" />
            <span className="text-amber-400 font-medium">
              Jasa Pengelolaan Guest House Premium
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 tracking-tight">
            Biarkan Kami <span className="text-amber-400">Menghidupkan</span> Guest House Anda, Sebelum Ia{" "}
            <span className="text-red-400">'Berhantu'</span> dan Kehilangan Nilai
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 mb-12 leading-relaxed max-w-3xl mx-auto">
            Properti yang tidak terurus akan menjadi beban, bukan aset. Dengan manajemen profesional, guest house Anda bisa kembali bernapas, hidup, dan menghasilkan profit yang stabil.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">

            {/* Tombol Konsultasi */}
            <button
              onClick={() => navigate("/konsultasi")}
              className="group bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-4 rounded-lg transition-all duration-300 flex items-center gap-2 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              <TrendingUp className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Bangkitkan Guest House Anda — Konsultasi Gratis
            </button>

            {/* Tombol Pelajari Lebih Lanjut (SUDAH FIX) */}
            <button
              onClick={() => navigate("/learn-more")}
              className="border-2 border-white/30 hover:border-white/60 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:bg-white/5"
            >
              Pelajari Lebih Lanjut
            </button>

          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
