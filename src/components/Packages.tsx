import { Sparkles, Crown, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Packages() {
  const navigate = useNavigate();

  const packages = [
    {
      icon: Sparkles,
      name: "Paket Reborn",
      subtitle: "Bagi Hasil",
      description:
        "Solusi untuk guest house yang stagnan, sepi, atau mulai menurun. Kami hidupkan kembali properti Anda.",
      features: [
        "Survey & Audit Properti Gratis",
        "Deep Cleaning & Revitalisasi",
        "Optimasi Listing OTA",
        "Manajemen Tamu Profesional",
        "Marketing & Promosi Aktif",
        "Revenue Share Model",
      ],
      gradient: "from-blue-500 to-blue-600",
      border: "border-blue-500/50",
      glow: "shadow-[0_0_25px_rgba(59,130,246,0.4)]",
    },
    {
      icon: Crown,
      name: "Paket Full Management Premium",
      subtitle: "Operasional Lengkap",
      description:
        "Operasional, tamu, kebersihan, marketing — semua handled. Anda hanya terima laporan & profit bulanan.",
      features: [
        "Semua Fitur Paket Reborn",
        "Housekeeping Daily Premium",
        "Maintenance Berkala Terjadwal",
        "Kontrol Keamanan 24/7",
        "Laporan Keuangan Transparan",
        "Dedicated Property Manager",
        "Priority Support",
      ],
      gradient: "from-amber-500 to-amber-600",
      border: "border-amber-500/50",
      glow: "shadow-[0_0_25px_rgba(245,158,11,0.4)]",
      popular: true,
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-20">
          <div className="inline-block bg-amber-500/20 text-amber-400 px-6 py-2 rounded-full font-semibold mb-6">
            Paket Eksklusif Kami
          </div>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Transformasi Properti Anda<span className="text-amber-400"> Sekarang.</span>
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto">
            Pilih paket terbaik yang sesuai dengan kebutuhan guest house Anda.
            Kami hadir untuk meningkatkan okupansi, pengalaman tamu, dan profit bulanan Anda.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-slate-800 rounded-3xl p-10 border-2 ${pkg.border} transition-all duration-300 hover:scale-[1.04] hover:${pkg.glow}`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                    PALING POPULER
                  </span>
                </div>
              )}

              {/* Icon */}
              <div
                className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${pkg.gradient} flex items-center justify-center mb-8 shadow-xl`}
              >
                <pkg.icon className="w-10 h-10 text-white" />
              </div>

              {/* Package Title */}
              <h3 className="text-3xl font-bold mb-2">{pkg.name}</h3>
              <p className="text-xl text-amber-400 mb-4">{pkg.subtitle}</p>
              <p className="text-slate-400 mb-10">{pkg.description}</p>

              {/* Features */}
              <div className="space-y-4 mb-10">
                {pkg.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-lg bg-green-500/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-green-400" />
                    </div>
                    <span className="text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Button */}
              <button
                onClick={() => navigate(`/payment/${index}`)}
                className={`w-full bg-gradient-to-r ${pkg.gradient} font-bold px-8 py-4 rounded-xl shadow-lg hover:opacity-90 transition-all duration-300`}
              >
                Pilih Paket Ini
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
