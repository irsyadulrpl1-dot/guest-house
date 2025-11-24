import { TrendingUp, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FinalCTA() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <div className="inline-block bg-red-500/20 text-red-400 px-6 py-2 rounded-full font-semibold mb-8">
          Jangan Tunda Lagi
        </div>

        <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Sebelum Guest House Anda<br />
          <span className="text-red-400">'Benar-Benar Menjadi Rumah Kosong'...</span><br />
          <span className="text-amber-400">Biarkan Kami Mengelolanya.</span>
        </h2>

        <p className="text-xl md:text-2xl text-slate-300 mb-12 leading-relaxed">
          Kami siap mengubahnya menjadi aset produktif yang hidup dan menghasilkan.
        </p>

        {/* Tombol CTA dengan Link */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          
          {/* Tombol menuju Learn More */}
          <Link
            to="/learn-more"
            className="group bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-10 py-5 rounded-xl transition-all duration-300 flex items-center gap-3 shadow-2xl hover:shadow-3xl hover:scale-110 text-lg"
          >
            <TrendingUp className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            Hidupkan Kembali Properti Anda Sekarang
          </Link>

          {/* Tombol menuju Konsultasi */}
          <Link
            to="/schedule-survey"
            className="border-2 border-white/30 hover:border-white/60 text-white font-bold px-10 py-5 rounded-xl transition-all duration-300 hover:bg-white/10 flex items-center gap-3 text-lg"
          >
            <Calendar className="w-6 h-6" />
            Jadwalkan Survey Gratis
          </Link>

        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
            <div className="text-4xl font-bold text-amber-400 mb-2">30 Hari</div>
            <div className="text-slate-300">Transformasi Terlihat</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
            <div className="text-4xl font-bold text-amber-400 mb-2">100%</div>
            <div className="text-slate-300">Garansi Kepuasan</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
            <div className="text-4xl font-bold text-amber-400 mb-2">24/7</div>
            <div className="text-slate-300">Support Dedikasi</div>
          </div>
        </div>
      </div>
    </section>
  );
}
