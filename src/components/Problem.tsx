import { AlertTriangle, TrendingDown, Eye, Star, DollarSign, Home } from 'lucide-react';

export default function Problem() {
  const problems = [
    { icon: TrendingDown, text: "Tamu sedikit → suasana sepi → properti terasa 'dingin' dan tidak hidup" },
    { icon: AlertTriangle, text: "Fasilitas mulai rusak karena jarang digunakan" },
    { icon: Home, text: "Debu menumpuk, membuat kesan seperti rumah tua tak berpenghuni" },
    { icon: Star, text: "Review buruk membuat calon tamu takut untuk booking" },
    { icon: Eye, text: "Foto di OTA tampak kusam, tidak menarik" },
    { icon: DollarSign, text: "Okupansi turun, profit habis, tapi biaya operasional tetap berjalan" }
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block bg-red-50 text-red-600 px-6 py-2 rounded-full font-semibold mb-6">
            Masalah yang Sering Diabaikan
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Guest House yang Tidak Dirawat<br />
            Lama-Lama Akan Jadi <span className="text-red-600">'Rumah Kosong'</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border border-slate-200">
            <p className="text-xl text-slate-700 mb-8 leading-relaxed">
              Pemilik guest house sering tidak sadar...
            </p>

            <div className="space-y-6">
              {problems.map((problem, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 hover:bg-red-50 transition-all duration-300 border border-transparent hover:border-red-200"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <problem.icon className="w-6 h-6 text-red-600" />
                  </div>
                  <p className="text-slate-700 leading-relaxed pt-2">{problem.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl text-center">
              <p className="text-lg text-slate-300 mb-2">
                Semua ini membuat properti Anda seperti bangunan yang perlahan <span className="text-red-400 font-bold">"mati"</span>.
              </p>
              <p className="text-xl text-amber-400 font-bold">
                Namun kabar baiknya: semua itu bisa dibalik.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
