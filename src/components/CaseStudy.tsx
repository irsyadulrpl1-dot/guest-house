import { TrendingUp, Users, Star, DollarSign } from 'lucide-react';

export default function CaseStudy() {
  const metrics = [
    { icon: Users, label: "Okupansi", before: "35%", after: "92%", color: "text-blue-600" },
    { icon: Star, label: "Rating", before: "3.2", after: "4.8", color: "text-amber-600" },
    { icon: DollarSign, label: "Revenue Bulanan", before: "Rp 8jt", after: "Rp 28jt", color: "text-green-600" },
    { icon: TrendingUp, label: "ROI", before: "-15%", after: "+180%", color: "text-purple-600" }
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block bg-amber-500/20 text-amber-400 px-6 py-2 rounded-full font-semibold mb-6">
            Studi Kasus
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Bagaimana Kami Mengubah Guest House <span className="text-red-400">'Sepi'</span><br />
            Menjadi <span className="text-amber-400">Bintang 4.8</span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-slate-700">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {metrics.map((metric, index) => (
                <div key={index} className="text-center">
                  <div className="bg-slate-900 rounded-2xl p-6 mb-4">
                    <metric.icon className={`w-8 h-8 ${metric.color} mx-auto mb-4`} />
                    <div className="text-sm text-slate-400 mb-2">{metric.label}</div>
                    <div className="flex items-center justify-center gap-3">
                      <span className="text-lg text-red-400 line-through">{metric.before}</span>
                      <span className="text-2xl text-green-400 font-bold">→</span>
                      <span className="text-2xl text-green-400 font-bold">{metric.after}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 border-l-4 border-amber-500">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl">💼</span>
                  </div>
                </div>
                <div>
                  <p className="text-lg text-slate-300 leading-relaxed mb-4">
                    "Guest house saya awalnya seperti <span className="text-red-400 font-semibold">rumah kosong</span>: sepi, berdebu, dan mulai rusak. Setelah 3 bulan dikelola tim ini, tiba-tiba penuh setiap akhir pekan. Rating naik ke <span className="text-amber-400 font-bold">4.8</span> dan properti terasa <span className="text-green-400 font-semibold">hidup kembali</span>."
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="h-1 w-12 bg-amber-500 rounded-full"></div>
                    <p className="text-amber-400 font-semibold">Tuan Steven</p>
                    <span className="text-slate-500">•</span>
                    <p className="text-slate-400">Pemilik Guest House Premium</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
