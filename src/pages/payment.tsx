import { useParams, Link } from "react-router-dom";
import { Check, ArrowLeft, Star, Shield, Users, TrendingUp, Clock, Headphones, ChevronDown, ChevronUp, Calendar, DollarSign, FileText, UserCheck, Settings, Crown } from "lucide-react";
import { useState, useEffect } from "react";

interface PackageItem {
  name: string;
  price: string;
  features: string[];
  gradient: string;
  description: string;
  highlights: string[];
  recommended?: boolean;
  premium?: boolean; // Tambahkan properti premium
  details?: {
    overview: string;
    process: string[];
    timeline: string;
    investment: string;
    support: string[];
    terms: string[];
  };
}

export default function Payment() {
  const { id } = useParams<{ id: string }>();
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const packages: PackageItem[] = [
    {
      name: "Paket Reborn",
      price: "Bagi Hasil",
      description: "Transformasi lengkap untuk properti Anda dengan model bagi hasil yang menguntungkan",
      features: [
        "Survey & Audit Properti Gratis",
        "Deep Cleaning & Revitalisasi",
        "Optimasi Listing OTA",
        "Manajemen Tamu Profesional",
        "Marketing & Promosi Aktif",
        "Revenue Share Model",
      ],
      highlights: [
        "Ideal untuk properti yang perlu revitalisasi",
        "Tanpa biaya setup awal",
        "Fokus pada peningkatan okupansi"
      ],
      gradient: "from-blue-500 to-blue-600",
      details: {
        overview: "Paket Reborn dirancang khusus untuk properti yang membutuhkan transformasi menyeluruh. Dengan model bagi hasil, kami fokus meningkatkan nilai properti Anda tanpa biaya awal.",
        process: [
          "Survey dan audit properti menyeluruh",
          "Perencanaan strategi revitalisasi",
          "Implementasi deep cleaning dan perbaikan",
          "Optimasi listing di platform OTA",
          "Peluncuran kampanye marketing",
          "Monitoring dan penyesuaian berkelanjutan"
        ],
        timeline: "Proses revitalisasi membutuhkan waktu 2-4 minggu tergantung kondisi properti. Hasil peningkatan okupansi biasanya terlihat dalam 30-60 hari pertama.",
        investment: "Tidak ada biaya setup awal. Model bagi hasil 30:70 (30% untuk Anda, 70% untuk kami) dari pendapatan bersih setelah dikurangi biaya operasional.",
        support: [
          "Dedicated account manager",
          "Laporan bulanan komprehensif",
          "Support 24/7 untuk tamu",
          "Maintenance darurat 24 jam"
        ],
        terms: [
          "Kontrak minimal 6 bulan",
          "Bagi hasil berlaku untuk semua pemesanan yang dikelola",
          "Biaya operasional ditanggung bersama sesuai kesepakatan",
          "Pemilik tetap memiliki kontrol atas keputusan besar properti"
        ]
      }
    },
    {
      name: "Paket Full Management Premium",
      price: "Operasional Lengkap",
      description: "Solusi manajemen properti all-inclusive dengan layanan premium untuk hasil maksimal",
      features: [
        "Semua Fitur Paket Reborn",
        "Housekeeping Daily Premium",
        "Maintenance Berkala Terjadwal",
        "Kontrol Keamanan 24/7",
        "Laporan Keuangan Transparan",
        "Dedicated Property Manager",
        "Priority Support",
      ],
      highlights: [
        "Layanan premium untuk properti eksklusif",
        "Tim profesional berpengalaman",
        "Hasil terukur dengan laporan bulanan"
      ],
      gradient: "from-amber-600 to-orange-700", // Gradien yang lebih dalam
      recommended: true,
      premium: true, // Tandai sebagai premium
      details: {
        overview: "Paket Full Management Premium adalah solusi komprehensif untuk pemilik properti yang ingin hasil maksimal tanpa terlibat dalam operasional sehari-hari. Tim profesional kami menangani semua aspek manajemen.",
        process: [
          "Audit properti dan analisis pasar",
          "Penetapan standar operasional premium",
          "Rekrutmen dan training staf khusus",
          "Implementasi sistem manajemen canggih",
          "Kampanye marketing tersegmentasi",
          "Monitoring kualitas dan penyesuaian berkelanjutan"
        ],
        timeline: "Setup awal membutuhkan waktu 3-5 minggu. Peningkatan pendapatan dan okupansi biasanya terlihat dalam 45 hari pertama dengan stabilisasi penuh dalam 3 bulan.",
        investment: "Biaya manajemen 20% dari pendapatan kotor. Biaya setup awal Rp 5.000.000 untuk properti dengan 5 kamar atau lebih (disesuaikan untuk properti lebih besar).",
        support: [
          "Dedicated property manager onsite",
          "Akses dashboard real-time 24/7",
          "Laporan keuangan mingguan dan bulanan",
          "Meeting review kinerja bulanan",
          "Hotline darurat 24/7"
        ],
        terms: [
          "Kontrak minimal 12 bulan",
          "Biaya setup dibayar di awal kontrak",
          "Biaya operasional termasuk dalam biaya manajemen",
          "Pemilik mendapat laporan keuangan transparan setiap bulan"
        ]
      }
    },
  ];

  const selected = packages[Number(id)];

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
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleWhatsApp = () => {
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    setTimeout(() => {
      const waNumber = "6282143011206";
      const text = `
Halo, saya ingin memesan paket guest house:

Nama: ${formData.name}
No WA: ${formData.phone}
Email: ${formData.email}

Paket yang dipilih: ${selected.name}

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

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  if (!selected) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-center">
          <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-12 h-12 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Paket tidak ditemukan.</h2>
          <Link to="/" className="text-blue-400 hover:text-blue-300 underline">
            Kembali ke beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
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

        <div className={`text-center mb-10 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "200ms" }}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Konfirmasi Pemesanan Paket
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* DETAIL PAKET */}
          <div className={`relative ${
            selected.premium 
              ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-amber-900/50 shadow-2xl' 
              : 'bg-slate-800/50 backdrop-blur-sm border-white/10'
          } p-8 rounded-3xl overflow-hidden transition-all duration-500 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
          }`} style={{ transitionDelay: "300ms" }}>
            
            {/* Subtle Premium Border & Badge */}
            {selected.premium && (
              <>
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-700/20 via-transparent to-amber-700/20 p-[1px] -z-10">
                  <div className="w-full h-full rounded-3xl bg-slate-900/90"></div>
                </div>
                <div className="absolute top-6 right-6 z-10">
                  <div className="flex items-center gap-1 text-amber-400 text-sm font-semibold">
                    <Crown className="w-4 h-4" />
                    PREMIUM
                  </div>
                </div>
              </>
            )}
            
            <div className="relative z-10">
              <h3 className={`mb-2 ${selected.premium ? 'text-4xl' : 'text-3xl'} font-bold`}>{selected.name}</h3>
              <p className={`mb-4 ${selected.premium ? 'text-3xl' : 'text-2xl'} font-semibold text-amber-400`}>
                {selected.price}
              </p>
              <p className="text-slate-300 mb-8 leading-relaxed">{selected.description}</p>

              <div className="space-y-4 mb-8">
                {selected.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 group">
                    <div className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      selected.premium ? 'bg-amber-500/20' : 'bg-green-500/20'
                    }`}>
                      <Check className={`w-3 h-3 ${selected.premium ? 'text-amber-400' : 'text-green-400'}`} />
                    </div>
                    <span className="text-slate-300 group-hover:text-white transition-colors text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className={`border-t ${selected.premium ? 'border-amber-900/50' : 'border-slate-700'} pt-6`}>
                <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <Star className="w-5 h-5 text-amber-400" />
                  Keunggulan Paket
                </h4>
                <ul className="space-y-2">
                  {selected.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-slate-300 text-sm flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={toggleDetails}
                className={`w-full mt-8 font-medium px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-2 ${
                  selected.premium 
                    ? 'bg-amber-900/20 border border-amber-800/50 hover:bg-amber-900/30 text-amber-300' 
                    : 'bg-slate-700/50 hover:bg-slate-700/70 text-white'
                }`}
              >
                {showDetails ? (
                  <>
                    <ChevronUp className="w-5 h-5" />
                    Sembunyikan Detail
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-5 h-5" />
                    Lihat Detail Lengkap
                  </>
                )}
              </button>
            </div>
          </div>

          {/* FORM DATA PEMESAN */}
          <div className={`relative ${
            selected.premium 
              ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-amber-900/50 shadow-2xl' 
              : 'bg-slate-800/50 backdrop-blur-sm border-white/10'
          } p-8 rounded-3xl transition-all duration-500 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
          }`} style={{ transitionDelay: "400ms" }}>
            
            {selected.premium && (
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-700/20 via-transparent to-amber-700/20 p-[1px] -z-10">
                <div className="w-full h-full rounded-3xl bg-slate-900/90"></div>
              </div>
            )}

            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Users className="w-6 h-6 text-blue-400" />
                Data Pemesan
              </h3>

              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    placeholder="Nama lengkap"
                    className={`w-full p-4 rounded-xl text-white outline-none transition-all bg-slate-700/50 focus:bg-slate-700/70 border ${
                      formErrors.name ? 'border-red-500' : selected.premium ? 'border-amber-900/50 focus:border-amber-500/50' : 'border-transparent focus:border-blue-500/50'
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
                      formErrors.phone ? 'border-red-500' : selected.premium ? 'border-amber-900/50 focus:border-amber-500/50' : 'border-transparent focus:border-blue-500/50'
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
                      formErrors.email ? 'border-red-500' : selected.premium ? 'border-amber-900/50 focus:border-amber-500/50' : 'border-transparent focus:border-blue-500/50'
                    }`}
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  {formErrors.email && <p className="text-red-400 text-sm mt-1">{formErrors.email}</p>}
                </div>

                <textarea
                  name="message"
                  placeholder="Pesan tambahan (opsional)"
                  className="w-full p-4 rounded-xl text-white outline-none h-32 resize-none transition-all bg-slate-700/50 focus:bg-slate-700/70 border border-transparent focus:border-blue-500/50"
                  value={formData.message}
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <button
                className={`w-full font-bold px-8 py-4 rounded-xl mt-8 shadow-xl hover:shadow-2xl transform hover:scale-[1.02] transition-all flex items-center justify-center gap-2 relative overflow-hidden group ${
                  isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                } ${selected.premium ? 'bg-gradient-to-r from-amber-600 to-orange-700' : `bg-gradient-to-r ${selected.gradient}`}`}
                onClick={handleWhatsApp}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>Memproses...</>
                ) : (
                  <>
                    Konfirmasi via WhatsApp
                  </>
                )}
              </button>

              <div className="mt-6 flex items-center justify-center gap-2 text-slate-400 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>Dapatkan penawaran khusus untuk pemesanan hari ini</span>
              </div>
            </div>
          </div>
        </div>

        {/* PACKAGE DETAILS SECTION */}
        {selected.details && (
          <div className={`relative mt-10 ${
            selected.premium 
              ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-amber-900/50' 
              : 'bg-slate-800/50 backdrop-blur-sm border-white/10'
          } p-8 rounded-3xl shadow-2xl overflow-hidden transition-all duration-700 ${
            showDetails ? "max-h-screen opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-4"
          }`} style={{ transitionDelay: "100ms" }}>
            {selected.premium && (
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-700/20 via-transparent to-amber-700/20 p-[1px] -z-10">
                <div className="w-full h-full rounded-3xl bg-slate-900/90"></div>
              </div>
            )}
            
            <div className="relative z-10 grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-amber-400" />
                  Overview
                </h3>
                <p className="text-slate-300 mb-6">{selected.details.overview}</p>
                
                <h4 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-400" />
                  Proses Implementasi
                </h4>
                <ol className="space-y-2 mb-6">
                  {selected.details.process.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className={`w-6 h-6 ${selected.premium ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'} rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold`}>
                        {idx + 1}
                      </span>
                      <span className="text-slate-300">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              
              <div>
                <h4 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-green-400" />
                  Timeline
                </h4>
                <p className="text-slate-300 mb-6">{selected.details.timeline}</p>
                
                <h4 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-amber-400" />
                  Investasi
                </h4>
                <p className="text-slate-300 mb-6">{selected.details.investment}</p>
                
                <h4 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-purple-400" />
                  Dukungan
                </h4>
                <ul className="space-y-2 mb-6">
                  {selected.details.support.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className={`border-t ${selected.premium ? 'border-amber-900/50' : 'border-slate-700'} pt-6 mt-6`}>
              <h4 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-slate-400" />
                Syarat & Ketentuan
              </h4>
              <ul className="grid md:grid-cols-2 gap-2">
                {selected.details.terms.map((term, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 mt-1">•</span>
                    <span className="text-slate-300 text-sm">{term}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Additional Info Section */}
        <div className={`mt-16 grid md:grid-cols-3 gap-6 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "500ms" }}>
          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-white/10 flex items-start gap-4 hover:bg-slate-800/70 transition-all hover:shadow-xl group">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/30 transition-colors">
              <Shield className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h4 className="font-semibold mb-1 group-hover:text-blue-400 transition-colors">Garansi Kepuasan</h4>
              <p className="text-slate-400 text-sm">Jika tidak puas dalam 30 hari, kami akan mengembalikan biaya setup</p>
            </div>
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-white/10 flex items-start gap-4 hover:bg-slate-800/70 transition-all hover:shadow-xl group">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-green-500/30 transition-colors">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h4 className="font-semibold mb-1 group-hover:text-green-400 transition-colors">Hasil Terukur</h4>
              <p className="text-slate-400 text-sm">Rata-rata peningkatan okupansi hingga 40% dalam 3 bulan pertama</p>
            </div>
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-white/10 flex items-start gap-4 hover:bg-slate-800/70 transition-all hover:shadow-xl group">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500/30 transition-colors">
              <Headphones className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h4 className="font-semibold mb-1 group-hover:text-amber-400 transition-colors">Dukungan 24/7</h4>
              <p className="text-slate-400 text-sm">Tim support kami siap membantu kapan saja Anda membutuhkan</p>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className={`mt-12 text-center ${
          isVisible ? "opacity-100" : "opacity-0"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "600ms" }}>
          <div className="inline-flex items-center gap-6 text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>Respon cepat</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Transaksi aman</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>150+ klien puas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}