// src/pages/layanan/ManajemenTamu.tsx
import { Link } from "react-router-dom";
import { ArrowLeft, Star, Users, TrendingUp, MessageSquare, Check } from "lucide-react";

export default function ManajemenTamu() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Back to Home Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-700 to-slate-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl hover:from-slate-600 hover:to-slate-500 transition-all mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          Kembali ke Beranda
        </Link>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30">
            <Users className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-medium">Professional Guest Management</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Manajemen Tamu Profesional
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Tingkatkan kepuasan tamu dan rating properti Anda dengan layanan manajemen tamu yang profesional dan personal
          </p>
          <div className="flex items-center justify-center gap-8 text-slate-400">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400" />
              <span>4.9+ Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              <span>10,000+ Tamu</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span>95% Satisfaction</span>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Keuntungan Manajemen Tamu Profesional</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Tingkatkan Rating & Review",
                description: "Manajemen review dan rating positif untuk meningkatkan kepercayaan tamu",
                icon: Star
              },
              {
                title: "Meningkatkan Okupansi",
                description: "Strategi cerdas untuk meningkatkan okupansi hingga 95%",
                icon: TrendingUp
              },
              {
                title: "Hemat Biaya Operasional",
                description: "Mengurangi biaya operasional hingga 30%",
                icon: Users
              }
            ].map((benefit, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-slate-800/70 transition-all hover:shadow-xl">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-slate-400 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Layanan Kami</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Guest Communication",
                description: "Komunikasi proaktif dengan tamu sebelum, selama, dan setelah menginap",
                features: ["Pre-arrival Messages", "24/7 Support", "Multi-language", "Feedback Collection"]
              },
              {
                title: "Check-in & Check-out",
                description: "Proses check-in dan check-out yang seamless dan efisien",
                features: ["Digital Check-in", "Early/Late Arrivals", "Luggage Storage", "Express Check-out"]
              },
              {
                title: "Personalized Experience",
                description: "Layanan personal yang disesuaikan dengan kebutuhan setiap tamu",
                features: ["Welcome Amenities", "Special Occasions", "Local Recommendations", "Custom Requests"]
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-slate-800/70 transition-all hover:shadow-xl">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-slate-400 mb-4 text-sm">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center gap-2 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-green-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Apa Kata Klien Kami</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Diana Kusuma",
                property: "Villa Bali",
                text: "Rating properti kami naik dari 4.2 ke 4.9 dalam 3 bulan! Tamu sangat puas dengan layanan yang diberikan.",
                rating: 5
              },
              {
                name: "Sarah Wijaya",
                property: "Apartment Jakarta",
                text: "Profesional dan responsif. Review management berhasil naikkan rating ke 4.9.",
                rating: 5
              },
              {
                name: "Rudi Hermawan",
                property: "Guest House Bandung",
                text: "Hemat biaya perbaikan dengan preventive maintenance. Property value meningkat.",
                rating: 5
              }
            ].map((testim, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testim.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 mb-4 italic">"{testim.text}"</p>
                <div>
                  <div className="font-semibold">{testim.name}</div>
                  <div className="text-sm text-slate-400">{testim.property}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-8 rounded-3xl border border-blue-500/30">
            <h2 className="text-3xl font-bold mb-4">Tingkatkan Kepuasan Tamu Anda</h2>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Bergabung dengan 100+ pemilik properti yang telah meningkatkan rating dan kepuasan tamu dengan layanan kami
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                to="/konsultasi"
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                Konsultasi Sekarang
              </Link>
              <Link
                to="/payment/1"
                className="px-8 py-4 bg-slate-700/50 rounded-xl font-bold hover:bg-slate-700/70 transition-all flex items-center gap-2"
              >
                <Star className="w-5 h-5" />
                Lihat Paket Lainnya
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}