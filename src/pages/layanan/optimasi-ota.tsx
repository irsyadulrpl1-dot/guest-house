import { Link } from "react-router-dom";
import { Check, ArrowLeft, Star, Users, TrendingUp, Headphones, FileText, Crown, Search, BarChart3, Globe, Hotel, Target, Zap, Award, MessageSquare, Eye, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

interface OTAPackage {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlights: string[];
  gradient: string;
  recommended?: boolean;
  icon: React.ElementType;
}

export default function OptimasiOTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    property: "",
    message: "",
  });

  const packages: OTAPackage[] = [
    {
      name: "Basic OTA Setup",
      price: "Rp 2.500.000",
      description: "Setup awal dan optimasi dasar untuk 2 platform OTA",
      features: [
        "Pendaftaran & Verifikasi 2 Platform OTA",
        "Optimasi Foto & Deskripsi Properti",
        "Setup Harga & Ketersediaan Dasar",
        "Response Template untuk Review",
        "Laporan Bulanan Sederhana",
        "Support via Email",
      ],
      highlights: [
        "Ideal untuk pemula",
        "Setup cepat 3-5 hari",
        "Cocok untuk 1-3 unit properti"
      ],
      gradient: "from-blue-500 to-blue-600",
      icon: Search
    },
    {
      name: "Professional Management",
      price: "Rp 5.000.000/bulan",
      description: "Manajemen komprehensif untuk multi-platform dengan strategi dinamis",
      features: [
        "Semua Fitur Basic",
        "Manajemen 5+ Platform OTA",
        "Dynamic Pricing Strategy",
        "Channel Manager Integration",
        "Competitor Analysis",
        "Review Management Proaktif",
        "Laporan Analitik Mingguan",
        "Support 24/7",
      ],
      highlights: [
        "Maksimalkan okupansi & revenue",
        "Strategi harga otomatis",
        "Dashboard real-time"
      ],
      gradient: "from-purple-500 to-purple-600",
      recommended: true,
      icon: BarChart3
    },
    {
      name: "Enterprise Solution",
      price: "Custom",
      description: "Solusi enterprise untuk portfolio properti skala besar",
      features: [
        "Semua Fitur Professional",
        "Unlimited Platform Integration",
        "Custom API Development",
        "Dedicated Account Manager",
        "Business Intelligence Dashboard",
        "Market Expansion Strategy",
        "Training Tim Internal",
        "SLA Guarantee",
      ],
      highlights: [
        "Untuk manajemen 10+ properti",
        "Custom workflow & reporting",
        "ROI guarantee"
      ],
      gradient: "from-amber-600 to-orange-700",
      icon: Crown
    },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const validateForm = () => {
    const errors: {[key: string]: string} = {};
    
    if (!formData.name.trim()) {
      errors.name = "Nama lengkap harus diisi";
    }
    
    if (!formData.phone.trim()) {
      errors.phone = "Nomor WhatsApp harus diisi";
    } else if (!/^\d+$/.test(formData.phone.replace(/\s/g, ""))) {
      errors.phone = "Nomor WhatsApp hanya boleh angka";
    }
    
    if (!formData.email.trim()) {
      errors.email = "Email harus diisi";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = "Format email tidak valid";
    }

    if (!formData.property.trim()) {
      errors.property = "Nama properti harus diisi";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleWhatsApp = (packageName: string) => {
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    setTimeout(() => {
      const waNumber = "6282143011206";
      const text = `
Halo, saya tertarik dengan layanan Optimasi OTA:

Nama: ${formData.name}
No WA: ${formData.phone}
Email: ${formData.email}
Properti: ${formData.property}

Paket yang dipilih: ${packageName}

Pesan Tambahan:
 ${formData.message}
      `;
      const encoded = encodeURIComponent(text);
      window.open(`https://wa.me/${waNumber}?text=${encoded}`, "_blank");
      setIsSubmitting(false);
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: "" }));
    }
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
            <Globe className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-medium">Online Travel Agency Optimization</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Optimasi OTA Maksimal
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Maksimalkan okupansi dan revenue properti Anda dengan strategi optimasi OTA yang terbukti efektif
          </p>
          <div className="flex items-center justify-center gap-8 text-slate-400">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span>+40% Okupansi</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400" />
              <span>4.8+ Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              <span>200+ Properti</span>
            </div>
          </div>
        </div>

        {/* What is OTA Section */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "300ms" }}>
          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
            <h2 className="text-3xl font-bold mb-6 text-center">Apa itu Optimasi OTA?</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-slate-300 mb-4 leading-relaxed">
                  OTA (Online Travel Agency) Optimization adalah strategi sistematis untuk meningkatkan visibilitas, 
                  booking rate, dan revenue properti Anda di platform booking online seperti Booking.com, Airbnb, 
                  Expedia, dan lainnya.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Kami menggunakan pendekatan data-driven untuk mengoptimalkan setiap aspek listing Anda, 
                  dari foto dan deskripsi hingga strategi pricing dinamis yang responsif terhadap perubahan pasar.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-700/50 p-4 rounded-xl text-center">
                  <Hotel className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold">15+</div>
                  <div className="text-sm text-slate-400">Platform OTA</div>
                </div>
                <div className="bg-slate-700/50 p-4 rounded-xl text-center">
                  <Target className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold">95%</div>
                  <div className="text-sm text-slate-400">Target Tercapai</div>
                </div>
                <div className="bg-slate-700/50 p-4 rounded-xl text-center">
                  <Zap className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold">3x</div>
                  <div className="text-sm text-slate-400">Lebih Cepat</div>
                </div>
                <div className="bg-slate-700/50 p-4 rounded-xl text-center">
                  <Award className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold">A+</div>
                  <div className="text-sm text-slate-400">Quality Score</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "400ms" }}>
          <h2 className="text-3xl font-bold mb-8 text-center">Layanan Optimasi Kami</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Search,
                title: "Listing Optimization",
                description: "Optimasi foto, deskripsi, dan fasilitas untuk menarik lebih banyak booking",
                features: ["Professional Photography", "Compelling Descriptions", "Amenity Optimization"]
              },
              {
                icon: BarChart3,
                title: "Dynamic Pricing",
                description: "Strategi harga otomatis berdasarkan demand, kompetitor, dan seasonality",
                features: ["AI-Powered Pricing", "Competitor Monitoring", "Revenue Management"]
              },
              {
                icon: MessageSquare,
                title: "Review Management",
                description: "Manajemen review dan rating untuk meningkatkan trust & visibility",
                features: ["Review Response", "Rating Improvement", "Guest Communication"]
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-slate-800/70 transition-all hover:shadow-xl group">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="w-6 h-6 text-white" />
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

        {/* Pricing Packages */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "500ms" }}>
          <h2 className="text-3xl font-bold mb-8 text-center">Paket Layanan</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg, idx) => (
              <div key={idx} className={`relative ${
                pkg.recommended 
                  ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-2 border-purple-500/50 shadow-2xl scale-105' 
                  : 'bg-slate-800/50 backdrop-blur-sm border border-white/10'
              } p-6 rounded-2xl hover:shadow-xl transition-all`}>
                {pkg.recommended && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="px-4 py-1 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full text-xs font-bold">
                      RECOMMENDED
                    </div>
                  </div>
                )}
                
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-r ${pkg.gradient}`}>
                    <pkg.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{pkg.name}</h3>
                    <p className="text-2xl font-bold text-amber-400">{pkg.price}</p>
                  </div>
                </div>
                
                <p className="text-slate-300 mb-4 text-sm">{pkg.description}</p>
                
                <div className="space-y-2 mb-4">
                  {pkg.features.map((feature, fidx) => (
                    <div key={fidx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-slate-700 pt-4 mb-4">
                  <ul className="space-y-1">
                    {pkg.highlights.map((highlight, hidx) => (
                      <li key={hidx} className="text-xs text-slate-400 flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber-400" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <button
                  onClick={() => handleWhatsApp(pkg.name)}
                  className={`w-full font-medium px-4 py-3 rounded-xl transition-all ${
                    pkg.recommended 
                      ? 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700' 
                      : `bg-gradient-to-r ${pkg.gradient} hover:opacity-90`
                  }`}
                >
                  Pilih Paket
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form Section */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "600ms" }}>
          <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 rounded-3xl border border-white/10">
            <h2 className="text-3xl font-bold mb-6 text-center">Konsultasi Gratis</h2>
            <p className="text-center text-slate-300 mb-8">
              Dapatkan analisis gratis untuk properti Anda dan rekomendasi strategi optimasi terbaik
            </p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="space-y-4">
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      placeholder="Nama lengkap"
                      className={`w-full p-4 rounded-xl text-white outline-none transition-all bg-slate-700/50 focus:bg-slate-700/70 border ${
                        formErrors.name ? 'border-red-500' : 'border-transparent focus:border-blue-500/50'
                      }`}
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                    {formErrors.name && <p className="text-red-400 text-sm mt-1">{formErrors.name}</p>}
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      name="phone"
                      placeholder="Nomor WhatsApp"
                      className={`w-full p-4 rounded-xl text-white outline-none transition-all bg-slate-700/50 focus:bg-slate-700/70 border ${
                        formErrors.phone ? 'border-red-500' : 'border-transparent focus:border-blue-500/50'
                      }`}
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                    {formErrors.phone && <p className="text-red-400 text-sm mt-1">{formErrors.phone}</p>}
                  </div>

                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      className={`w-full p-4 rounded-xl text-white outline-none transition-all bg-slate-700/50 focus:bg-slate-700/70 border ${
                        formErrors.email ? 'border-red-500' : 'border-transparent focus:border-blue-500/50'
                      }`}
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                    {formErrors.email && <p className="text-red-400 text-sm mt-1">{formErrors.email}</p>}
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      name="property"
                      placeholder="Nama Properti"
                      className={`w-full p-4 rounded-xl text-white outline-none transition-all bg-slate-700/50 focus:bg-slate-700/70 border ${
                        formErrors.property ? 'border-red-500' : 'border-transparent focus:border-blue-500/50'
                      }`}
                      value={formData.property}
                      onChange={handleInputChange}
                    />
                    {formErrors.property && <p className="text-red-400 text-sm mt-1">{formErrors.property}</p>}
                  </div>

                  <textarea
                    name="message"
                    placeholder="Ceritakan tentang properti Anda (opsional)"
                    className="w-full p-4 rounded-xl text-white outline-none h-32 resize-none transition-all bg-slate-700/50 focus:bg-slate-700/70 border border-transparent focus:border-blue-500/50"
                    value={formData.message}
                    onChange={handleInputChange}
                  ></textarea>
                </div>
              </div>
              
              <div className="flex flex-col justify-center">
                <div className="bg-slate-700/50 p-6 rounded-xl mb-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-blue-400" />
                    Yang Akan Anda Dapatkan:
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-400 mt-0.5" />
                      <span className="text-slate-300">Audit menyeluruh listing OTA Anda</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-400 mt-0.5" />
                      <span className="text-slate-300">Analisis kompetitor di area Anda</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-400 mt-0.5" />
                      <span className="text-slate-300">Rekomendasi strategi pricing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-400 mt-0.5" />
                      <span className="text-slate-300">Estimasi potensi peningkatan revenue</span>
                    </li>
                  </ul>
                </div>
                
                <button
                  className={`w-full font-bold px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-[1.02] transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 ${
                    isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                  onClick={() => handleWhatsApp("Konsultasi Gratis")}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>Memproses...</>
                  ) : (
                    <>
                      Mulai Konsultasi Gratis
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Process Section */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "700ms" }}>
          <h2 className="text-3xl font-bold mb-8 text-center">Proses Kerja Kami</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Audit & Analysis", desc: "Analisis menyeluruh kondisi listing saat ini" },
              { step: 2, title: "Strategy Planning", desc: "Buat strategi optimasi yang disesuaikan" },
              { step: 3, title: "Implementation", desc: "Implementasi perubahan dan optimasi" },
              { step: 4, title: "Monitor & Optimize", desc: "Monitoring berkelanjutan dan penyesuaian" }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "800ms" }}>
          <h2 className="text-3xl font-bold mb-8 text-center">Apa Kata Klien Kami</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Budi Santoso",
                property: "Villa Batu",
                text: "Okupansi naik 60% dalam 2 bulan! Strategi pricing dinamis sangat membantu.",
                rating: 5
              },
              {
                name: "Sarah Wijaya",
                property: "Apartment Jakarta",
                text: "Profesional dan responsif. Review management berhasil naikkan rating ke 4.9.",
                rating: 5
              },
              {
                name: "Ahmad Fauzi",
                property: "Guest House Bandung",
                text: "ROI 300% dalam 6 bulan. Best investment untuk properti saya!",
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
        <div className={`text-center ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "900ms" }}>
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-8 rounded-3xl border border-blue-500/30">
            <h2 className="text-3xl font-bold mb-4">Siap Maksimalkan Revenue Properti Anda?</h2>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Bergabung dengan 200+ pemilik properti yang telah meningkatkan okupansi dan revenue dengan layanan kami
            </p>
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => handleWhatsApp("Consultation")}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
              >
                <Headphones className="w-5 h-5" />
                Konsultasi Sekarang
              </button>
              <Link
                to="/payment/1"
                className="px-8 py-4 bg-slate-700/50 rounded-xl font-bold hover:bg-slate-700/70 transition-all flex items-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Lihat Paket Lainnya
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}