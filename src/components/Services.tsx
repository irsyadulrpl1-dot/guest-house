import { Clock, Sparkles, TrendingUp, Wrench, Shield } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Clock,
      title: "Manajemen Tamu 24/7",
      description: "Tamu selalu merasa disambut — bukan seperti masuk bangunan kosong.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Sparkles,
      title: "Housekeeping Hotel-Class",
      description: "Fasilitas bersih, wangi, rapi. Tidak ada 'energi rumah kosong' lagi.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: TrendingUp,
      title: "Optimasi Listing OTA",
      description: "Kami mempercantik visual, copywriting, dan strategi agar guest house Anda tampil paling menarik.",
      color: "from-amber-500 to-amber-600"
    },
    {
      icon: Wrench,
      title: "Maintenance Berkala",
      description: "Kami pastikan properti tetap sehat. Tidak ada AC rusak, bocor, atau 'kerusakan kecil yang jadi penyakit besar'.",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Shield,
      title: "Kontrol Keamanan & Kenyamanan",
      description: "Properti selalu dijaga, tidak ada risiko rusak, kosong, atau tak terpantau.",
      color: "from-red-500 to-red-600"
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block bg-amber-500/20 text-amber-400 px-6 py-2 rounded-full font-semibold mb-6">
            Layanan Premium
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Layanan Pengelolaan Guest House<br />
            <span className="text-amber-400">Berstandar Hospitality Premium</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-amber-500/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-4 group-hover:text-amber-400 transition-colors">
                {service.title}
              </h3>

              <p className="text-slate-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
