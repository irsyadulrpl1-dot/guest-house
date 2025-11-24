// src/pages/perusahaan/studi-kasus.tsx
import { Link } from "react-router-dom";
import { ArrowLeft, Star, TrendingUp, Users, Award, Target, ArrowRight, MapPin, BarChart3, Eye, MessageSquare } from "lucide-react";
import { useState, useEffect } from "react";

export default function StudiKasus() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const caseStudies = [
    {
      id: 1,
      title: "Villa Bali Oasis",
      category: "villa",
      location: "Bali",
      client: "Budi Santoso",
      before: {
        occupancy: "45%",
        revenue: "Rp 15 juta/bulan",
        rating: "3.8",
        problems: [
          "Okupansi rendah di low season",
          "Harga tidak kompetitif",
          "Listing kurang menarik",
          "Tidak ada manajemen tamu profesional"
        ]
      },
      after: {
        occupancy: "85%",
        revenue: "Rp 35 juta/bulan",
        rating: "4.9",
        improvements: [
          "Okupansi meningkat 133%",
          "Revenue naik 133%",
          "Rating meningkat 29%"
        ]
      },
      solution: "Full management service dengan optimasi harga dinamis dan manajemen tamu profesional",
      duration: "6 bulan",
      testimonial: "Hasil melampaui ekspektasi! Okupansi naik drastis dan saya tidak perlu repot lagi mengurus properti.",
      image: "https://picsum.photos/seed/villa-bali/600/400.jpg",
      tags: ["Full Management", "Optimasi Harga", "Manajemen Tamu"]
    },
    {
      id: 2,
      title: "Urban Guest House Jakarta",
      category: "guest-house",
      location: "Jakarta",
      client: "Sarah Wijaya",
      before: {
        occupancy: "55%",
        revenue: "Rp 8 juta/bulan",
        rating: "4.1",
        problems: [
          "Response time lambat",
          "Cleaning tidak konsisten",
          "Tidak ada sistem booking online",
          "Review negatif menumpuk"
        ]
      },
      after: {
        occupancy: "90%",
        revenue: "Rp 18 juta/bulan",
        rating: "4.8",
        improvements: [
          "Okupansi meningkat 64%",
          "Revenue naik 125%",
          "Rating meningkat 17%"
        ]
      },
      solution: "Operational management dengan housekeeping profesional dan sistem digital",
      duration: "4 bulan",
      testimonial: "Profesionalisme tim luar biasa. Properti saya sekarang selalu full booking dengan review positif.",
      image: "https://picsum.photos/seed/guest-house-jkt/600/400.jpg",
      tags: ["Operational Management", "Housekeeping", "Digital System"]
    },
    {
      id: 3,
      title: "Beach Resort Lombok",
      category: "resort",
      location: "Lombok",
      client: "Ahmad Fauzi",
      before: {
        occupancy: "30%",
        revenue: "Rp 25 juta/bulan",
        rating: "3.5",
        problems: [
          "Marketing sangat terbatas",
          "Harga tidak kompetitif",
          "Fasilitas outdated",
          "Tidak ada optimasi OTA"
        ]
      },
      after: {
        occupancy: "75%",
        revenue: "Rp 55 juta/bulan",
        rating: "4.7",
        improvements: [
          "Okupansi meningkat 150%",
          "Revenue naik 120%",
          "Rating meningkat 34%"
        ]
      },
      solution: "Marketing digital dan optimasi OTA dengan renovasi fasilitas",
      duration: "8 bulan",
      testimonial: "Resort saya sekarang selalu ramai! Marketing yang dilakukan sangat efektif dan ROI luar biasa.",
      image: "https://picsum.photos/seed/resort-lombok/600/400.jpg",
      tags: ["Digital Marketing", "OTA Optimization", "Renovation"]
    },
    {
      id: 4,
      title: "Cozy Apartment Bandung",
      category: "apartment",
      location: "Bandung",
      client: "Maya Sari",
      before: {
        occupancy: "60%",
        revenue: "Rp 6 juta/bulan",
        rating: "4.0",
        problems: [
          "Manajemen tidak terstruktur",
          "Maintenance tidak teratur",
          "Tidak ada analisis kompetitor",
          "Pricing statis"
        ]
      },
      after: {
        occupancy: "88%",
        revenue: "Rp 12 juta/bulan",
        rating: "4.6",
        improvements: [
          "Okupansi meningkat 47%",
          "Revenue naik 100%",
          "Rating meningkat 15%"
        ]
      },
      solution: "Comprehensive management dengan dynamic pricing dan maintenance terjadwal",
      duration: "5 bulan",
      testimonial: "Sangat puas dengan layanan. Properti saya sekarang lebih terorganisir dan menguntungkan.",
      image: "https://picsum.photos/seed/apartment-bdg/600/400.jpg",
      tags: ["Comprehensive Management", "Dynamic Pricing", "Maintenance"]
    },
    {
      id: 5,
      title: "Mountain Villa Yogyakarta",
      category: "villa",
      location: "Yogyakarta",
      client: "Rudi Hermawan",
      before: {
        occupancy: "40%",
        revenue: "Rp 12 juta/bulan",
        rating: "3.7",
        problems: [
          "Tidak ada brand recognition",
          "Photo quality rendah",
          "Deskripsi tidak menarik",
          "Tidak ada promosi musiman"
        ]
      },
      after: {
        occupancy: "78%",
        revenue: "Rp 28 juta/bulan",
        rating: "4.8",
        improvements: [
          "Okupansi meningkat 95%",
          "Revenue naik 133%",
          "Rating meningkat 30%"
        ]
      },
      solution: "Brand development dan content marketing dengan photo professional",
      duration: "6 bulan",
      testimonial: "Villa saya sekarang sangat dikenal dan selalu booked. Branding yang dibuat sangat sukses!",
      image: "https://picsum.photos/seed/villa-yogya/600/400.jpg",
      tags: ["Brand Development", "Content Marketing", "Professional Photo"]
    },
    {
      id: 6,
      title: "City Apartment Surabaya",
      category: "apartment",
      location: "Surabaya",
      client: "Diana Kusuma",
      before: {
        occupancy: "50%",
        revenue: "Rp 7 juta/bulan",
        rating: "3.9",
        problems: [
          "Customer service buruk",
          "Check-in process rumit",
          "Tidak ada feedback system",
          "Komplain tidak ditangani"
        ]
      },
      after: {
        occupancy: "82%",
        revenue: "Rp 15 juta/bulan",
        rating: "4.7",
        improvements: [
          "Okupansi meningkat 64%",
          "Revenue naik 114%",
          "Rating meningkat 21%"
        ]
      },
      solution: "Customer experience improvement dengan digital check-in dan feedback system",
      duration: "4 bulan",
      testimonial: "Customer service sekarang excellent! Tamu sangat puas dan banyak yang repeat booking.",
      image: "https://picsum.photos/seed/apartment-sby/600/400.jpg",
      tags: ["Customer Experience", "Digital System", "Feedback Management"]
    }
  ];

  const filteredCases = activeFilter === "all" 
    ? caseStudies 
    : caseStudies.filter(cases => cases.category === activeFilter);

  const getCategoryColor = (category: string) => {
    const colors = {
      villa: "from-purple-500 to-purple-600",
      "guest-house": "from-blue-500 to-blue-600",
      resort: "from-green-500 to-green-600",
      apartment: "from-amber-500 to-amber-600"
    };
    return colors[category as keyof typeof colors] || "from-slate-500 to-slate-600";
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      villa: <Award className="w-4 h-4" />,
      "guest-house": <Users className="w-4 h-4" />,
      resort: <MapPin className="w-4 h-4" />,
      apartment: <Target className="w-4 h-4" />
    };
    return icons[category as keyof typeof icons] || <Target className="w-4 h-4" />;
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-6 relative overflow-hidden">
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
          className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-700 to-slate-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl hover:from-slate-600 hover:to-slate-500 transition-all mb-8 group ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
          style={{ transition: "all 0.5s ease-out", transitionDelay: "100ms" }}
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          Kembali ke Beranda
        </Link>

        {/* Hero Section */}
        <div className={`text-center mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "200ms" }}>
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30">
            <BarChart3 className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-medium">Studi Kasus Sukses</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Transformasi Nyata Properti Klien
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Lihat bagaimana kami membantu pemilik properti meningkatkan okupansi, revenue, dan kepuasan tamu
          </p>
          <div className="flex items-center justify-center gap-8 text-slate-400">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span>Rata-rata +120% Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400" />
              <span>4.7+ Rating Akhir</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              <span>50+ Studi Kasus</span>
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className={`mb-12 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "300ms" }}>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                activeFilter === "all"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                  : "bg-slate-800/50 text-slate-400 hover:bg-slate-700/50"
              }`}
            >
              Semua Kategori
            </button>
            <button
              onClick={() => setActiveFilter("villa")}
              className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                activeFilter === "villa"
                  ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white"
                  : "bg-slate-800/50 text-slate-400 hover:bg-slate-700/50"
              }`}
            >
              <Award className="w-4 h-4" />
              Villa
            </button>
            <button
              onClick={() => setActiveFilter("guest-house")}
              className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                activeFilter === "guest-house"
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                  : "bg-slate-800/50 text-slate-400 hover:bg-slate-700/50"
              }`}
            >
              <Users className="w-4 h-4" />
              Guest House
            </button>
            <button
              onClick={() => setActiveFilter("resort")}
              className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                activeFilter === "resort"
                  ? "bg-gradient-to-r from-green-500 to-green-600 text-white"
                  : "bg-slate-800/50 text-slate-400 hover:bg-slate-700/50"
              }`}
            >
              <MapPin className="w-4 h-4" />
              Resort
            </button>
            <button
              onClick={() => setActiveFilter("apartment")}
              className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                activeFilter === "apartment"
                  ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white"
                  : "bg-slate-800/50 text-slate-400 hover:bg-slate-700/50"
              }`}
            >
              <Target className="w-4 h-4" />
              Apartment
            </button>
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredCases.map((caseStudy, idx) => (
            <div
              key={caseStudy.id}
              className={`bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden hover:bg-slate-800/70 transition-all hover:shadow-xl hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transition: "all 0.5s ease-out", transitionDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={caseStudy.image}
                  alt={caseStudy.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${getCategoryColor(caseStudy.category)} text-white text-xs font-medium flex items-center gap-1`}>
                    {getCategoryIcon(caseStudy.category)}
                    {caseStudy.category.replace('-', ' ').charAt(0).toUpperCase() + caseStudy.category.slice(1).replace('-', ' ')}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-400">{caseStudy.location}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-sm text-slate-400">{caseStudy.client}</span>
                </div>

                <h3 className="text-xl font-bold mb-3">{caseStudy.title}</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-sm text-slate-400 mb-1">Sebelum</div>
                    <div className="text-lg font-bold text-red-400">{caseStudy.before.occupancy}</div>
                    <div className="text-xs text-slate-400">Okupansi</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-slate-400 mb-1">Setelah</div>
                    <div className="text-lg font-bold text-green-400">{caseStudy.after.occupancy}</div>
                    <div className="text-xs text-slate-400">Okupansi</div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-slate-400 mb-2">Solusi:</div>
                  <p className="text-slate-300 text-sm">{caseStudy.solution}</p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {caseStudy.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-2 py-1 bg-slate-700/50 rounded-full text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="bg-slate-700/30 rounded-xl p-4 mb-4">
                  <p className="text-slate-300 text-sm italic">"{caseStudy.testimonial}"</p>
                  <div className="flex items-center gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                    ))}
                    <span className="text-sm text-slate-400 ml-1">{caseStudy.after.rating}</span>
                  </div>
                </div>

                <button
                  onClick={() => window.open(`/case-study/${caseStudy.id}`, '_blank')}
                  className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-medium hover:from-blue-600 hover:to-purple-700 transition-all flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  Lihat Detail
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "600ms" }}>
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl p-8 border border-blue-500/30">
            <h2 className="text-3xl font-bold text-center mb-8">Pencapaian Kami</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">50+</div>
                <div className="text-slate-300">Studi Kasus Sukses</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400 mb-2">120%</div>
                <div className="text-slate-300">Rata-rata Kenaikan Revenue</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-amber-400 mb-2">4.7+</div>
                <div className="text-slate-300">Rating Rata-rata Akhir</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-400 mb-2">95%</div>
                <div className="text-slate-300">Klien Puas</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className={`text-center ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "700ms" }}>
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-8 rounded-3xl border border-blue-500/30">
            <h2 className="text-3xl font-bold mb-4">Siap Menjadi Studi Kasus Selanjutnya?</h2>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Bergabung dengan puluhan pemilik properti yang telah berhasil meningkatkan performa bisnis mereka bersama kami
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                to="/konsultasi"
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                Konsultasi Gratis
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/perusahaan/testimoni"
                className="px-8 py-4 bg-slate-700/50 rounded-xl font-bold hover:bg-slate-700/70 transition-all flex items-center gap-2"
              >
                <Star className="w-5 h-5" />
                Lihat Testimoni
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}