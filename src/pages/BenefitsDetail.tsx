// src/pages/BenefitsDetail.tsx
import { Link, useNavigate } from "react-router-dom";
import { 
  Home, TrendingUp, Users, Shield, DollarSign, Star, 
  HeadphonesIcon, MapPin, ArrowLeft, BarChart3, 
  CheckCircle, Zap, Target, Globe, Sparkles, ArrowRight, Quote,
  Building2, HandCoins
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Custom hook for intersection observer
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options]);

  return [ref, isIntersecting] as const;
};

// Animated Counter Component
const AnimatedCounter = ({ value, suffix = "" }: { value: string; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      const target = parseInt(value.replace(/[^0-9]/g, ""));
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setCount(Math.floor(current));
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isVisible, value]);

  return (
    <div ref={counterRef} className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
      {count}{suffix}
    </div>
  );
};

// Glass Morphism Card Component
const GlassCard = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isVisible && !hasAnimated) {
      setTimeout(() => setHasAnimated(true), delay);
    }
  }, [isVisible, hasAnimated, delay]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden transition-all duration-1000 transform ${
        hasAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-xl border border-white/20 rounded-2xl"></div>
      <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 border border-white/50">
        {children}
      </div>
    </div>
  );
};

// Feature Card Component
const FeatureCard = ({ 
  item, 
  colorClass, 
  index,
  onHover
}: { 
  item: any; 
  colorClass: string; 
  index: number;
  onHover: (index: number | null) => void;
}) => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`group relative transition-all duration-700 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClass} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>
      <div className="relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 border border-gray-100">
        <div className={`inline-flex p-3 rounded-xl ${colorClass} mb-6 transition-transform duration-500 group-hover:scale-110`}>
          {item.icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text transition-all duration-500">
          {item.title}
        </h3>
        <p className="text-gray-600 mb-4 leading-relaxed">{item.desc}</p>
        <div className="flex items-center gap-2 mb-3">
          <div className={`w-2 h-2 rounded-full ${colorClass.replace("100", "500")}`}></div>
          <span className={`font-semibold text-sm ${colorClass.replace("100", "600")}`}>
            {item.stats}
          </span>
        </div>
        <p className="text-gray-500 text-sm leading-relaxed">{item.detail}</p>
        <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${colorClass} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
      </div>
    </div>
  );
};

// Process Step Component
const ProcessStep = ({ step, index, isActive }: { step: any; index: number; isActive: boolean }) => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl opacity-0 ${isActive ? 'opacity-10' : ''} transition-opacity duration-500`}></div>
      <div className={`relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 border ${isActive ? 'border-indigo-200' : 'border-gray-100'}`}>
        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 mb-6 transition-all duration-500 ${isActive ? 'scale-110 rotate-6' : ''}`}>
          {step.icon}
        </div>
        <div className="flex items-center mb-3">
          <span className="text-3xl font-bold text-indigo-600 mr-3">0{index + 1}</span>
          <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
        </div>
        <p className="text-gray-600 leading-relaxed">{step.desc}</p>
        {index < 3 && (
          <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-indigo-200 to-purple-200 transform -translate-y-1/2"></div>
        )}
      </div>
    </div>
  );
};

// Section Divider Component
const SectionDivider = () => (
  <div className="relative py-12">
    <div className="absolute inset-0 flex items-center">
      <div className="w-full border-t border-gray-200"></div>
    </div>
    <div className="relative flex justify-center">
      <div className="bg-white px-6">
        <Sparkles className="w-6 h-6 text-indigo-600" />
      </div>
    </div>
  </div>
);

// Testimonial Card Component
const TestimonialCard = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      }`}
    >
      <div className="relative bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl shadow-2xl p-8 md:p-12 border border-emerald-100">
        <Quote className="absolute top-6 left-6 w-12 h-12 text-emerald-200" />
        <div className="relative z-10">
          <div className="flex mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
            ))}
          </div>
          <p className="text-xl text-gray-700 italic mb-8 leading-relaxed">
            "Sejak menggunakan layanan manajemen properti ini, okupansi guest house saya meningkat drastis. 
            Saya tidak perlu lagi khawatir tentang pemesanan, kebersihan, atau maintenance. 
            Semua ditangani secara profesional dan saya hanya menerima laporan bulanan beserta keuntungannya."
          </p>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="font-bold text-gray-900 text-lg">Budi Santoso</p>
              <p className="text-gray-600">Pemilik Villa di Bali</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function BenefitsDetail() {
  const navigate = useNavigate();
  const [hoveredProcess, setHoveredProcess] = useState<number | null>(null);

  // Fix: Properly handle the style element creation and cleanup
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
      }
      
      @keyframes pulse-glow {
        0%, 100% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.3); }
        50% { box-shadow: 0 0 40px rgba(16, 185, 129, 0.6); }
      }
      
      .float-animation {
        animation: float 6s ease-in-out infinite;
      }
      
      .pulse-glow {
        animation: pulse-glow 2s ease-in-out infinite;
      }
      
      .gradient-text {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      
      .hero-gradient {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      }
      
      .card-gradient {
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      }
    `;
    document.head.appendChild(style);
    
    // Return proper cleanup function
    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, []);
  
  const coreBenefits = [
    {
      title: "Guest house kembali ramai dan terasa hidup",
      desc: "Kami melakukan optimasi listing, foto profesional, dan strategi harga sehingga properti Anda kembali dipenuhi tamu.",
      icon: <Home className="w-6 h-6 text-emerald-600" />,
      stats: "Peningkatan okupansi hingga 85%",
      detail: "Dengan pendekatan data-driven, kami menganalisis pasar lokal dan kompetitor untuk menentukan harga optimal yang menarik tamu namun tetap menguntungkan."
    },
    {
      title: "Setiap ruangan kembali terawat dan bernilai",
      desc: "Tim maintenance dan housekeeping kami memastikan setiap ruang bersih, rapi, dan menarik.",
      icon: <Star className="w-6 h-6 text-emerald-600" />,
      stats: "Rating rata-rata 4.8+ bintang",
      detail: "Standar kebersihan 5-bintang dengan inspeksi rutin dan daftar periksa terperinci untuk memastikan kualitas konsisten di setiap area."
    },
    {
      title: "Rating & ulasan naik → booking meningkat",
      desc: "Manajemen reputasi dilakukan harian untuk menjaga rating tetap tinggi dan konsisten.",
      icon: <TrendingUp className="w-6 h-6 text-emerald-600" />,
      stats: "Peningkatan review positif 40%",
      detail: "Tim kami merespons setiap ulasan dalam 24 jam dan secara proaktif meminta ulasan dari tamu puas untuk meningkatkan visibilitas listing."
    }
  ];

  const operationalBenefits = [
    {
      title: "Tidak ada lagi kesan rumah kosong",
      desc: "Properti dikelola dengan standar operasional jelas sehingga tidak terlihat terbengkalai.",
      icon: <MapPin className="w-6 h-6 text-blue-600" />,
      stats: "Penanganan masalah < 2 jam",
      detail: "Sistem monitoring real-time memungkinkan kami mendeteksi dan menangani masalah sebelum berdampak pada pengalaman tamu."
    },
    {
      title: "Properti aman, bersih, dan menguntungkan",
      desc: "Kami menjaga keamanan, kebersihan, dan profitabilitas properti Anda setiap bulan.",
      icon: <Shield className="w-6 h-6 text-blue-600" />,
      stats: "Penghematan biaya operasional 25%",
      detail: "Dengan jaringan supplier terpercaya dan manajemen inventaris yang efisien, kami mengurangi biaya tanpa mengurangi kualitas."
    },
    {
      title: "Anda tinggal menerima laporan & profit",
      desc: "Semua operasional kami yang urus. Anda cukup menerima laporan dan keuntungan.",
      icon: <DollarSign className="w-6 h-6 text-blue-600" />,
      stats: "Laporan transparan setiap bulan",
      detail: "Dashboard online memberikan akses real-time ke kinerja properti, pendapatan, dan metrik penting lainnya kapan saja."
    }
  ];

  const statistics = [
    { value: "95", label: "Tingkat Kepuasan Klien", suffix: "%", icon: <CheckCircle className="w-6 h-6" /> },
    { value: "30", label: "Rata-rata Peningkatan Pendapatan", suffix: "%", icon: <TrendingUp className="w-6 h-6" /> },
    { value: "24", label: "Dukungan Pelanggan", suffix: "/7", icon: <HeadphonesIcon className="w-6 h-6" /> },
    { value: "100", label: "Properti Dikelola", suffix: "+", icon: <Building2 className="w-6 h-6" /> }
  ];

  const processSteps = [
    { 
      title: "Analisis & Konsultasi", 
      desc: "Kami audit properti Anda dan identifikasi peluang peningkatan",
      icon: <BarChart3 className="w-6 h-6 text-indigo-600" />
    },
    { 
      title: "Perencanaan Strategi", 
      desc: "Buat rencana khusus berdasarkan karakteristik unik properti Anda",
      icon: <Target className="w-6 h-6 text-indigo-600" />
    },
    { 
      title: "Implementasi & Optimasi", 
      desc: "Eksekusi rencana dengan monitoring dan penyesuaian berkelanjutan",
      icon: <Zap className="w-6 h-6 text-indigo-600" />
    },
    { 
      title: "Laporan & Pertumbuhan", 
      desc: "Analisis hasil dan identifikasi peluang pertumbuhan selanjutnya",
      icon: <Globe className="w-6 h-6 text-indigo-600" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50">
      {/* Background Decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 float-animation"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 float-animation" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 float-animation" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        
        {/* Back Button */}
        <Link 
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-xl text-gray-700 font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 mb-12 border border-gray-200 hover:-translate-y-1"
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali ke Beranda
        </Link>
        
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-semibold text-emerald-700">Solusi Manajemen Properti Terpercaya</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Detail Keuntungan
            </span>
            <br />
            <span className="text-gray-900">Pengelolaan Properti</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Kami tidak hanya mengelola properti Anda, kami mengoptimalkannya untuk mencapai potensi penuh. 
            Dengan pengalaman bertahun-tahun di industri hospitality, kami menghadirkan solusi komprehensif 
            yang mengubah properti Anda menjadi aset yang menguntungkan.
          </p>
        </div>

        {/* Statistics Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {statistics.map((stat, i) => (
            <GlassCard key={i} delay={i * 100}>
              <div className="p-6 text-center">
                <div className="flex justify-center mb-4 text-emerald-600">
                  {stat.icon}
                </div>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <div className="text-sm text-gray-600 mt-2 font-medium">{stat.label}</div>
              </div>
            </GlassCard>
          ))}
        </div>

        <SectionDivider />

        {/* Process Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Proses Kerja <span className="gradient-text">Kami</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Langkah sistematis kami memastikan properti Anda mendapatkan perhatian terbaik
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <ProcessStep 
                key={i} 
                step={step} 
                index={i} 
                isActive={hoveredProcess === i}
              />
            ))}
          </div>
        </div>

        <SectionDivider />

        {/* Core Benefits Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Keuntungan <span className="text-emerald-600">Utama</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Manfaat langsung yang akan Anda rasakan
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {coreBenefits.map((item, i) => (
              <FeatureCard 
                key={i} 
                item={item} 
                colorClass="bg-gradient-to-br from-emerald-100 to-teal-100" 
                index={i}
                onHover={setHoveredProcess}
              />
            ))}
          </div>
        </div>

        {/* Operational Benefits Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Manajemen <span className="text-blue-600">Operasional</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Pengelolaan harian yang profesional dan efisien
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {operationalBenefits.map((item, i) => (
              <FeatureCard 
                key={i} 
                item={item} 
                colorClass="bg-gradient-to-br from-blue-100 to-indigo-100" 
                index={i}
                onHover={setHoveredProcess}
              />
            ))}
          </div>
        </div>

        {/* Testimonial Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Apa Kata <span className="text-emerald-600">Klien</span> Kami
            </h2>
          </div>
          <TestimonialCard />
        </div>

        {/* CTA Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 p-12 md:p-16 text-center shadow-2xl">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <HandCoins className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">Penawaran Terbatas</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Siap Meningkatkan Pendapatan Properti Anda?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Hubungi kami hari ini untuk konsultasi gratis dan penawaran khusus untuk manajemen properti Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate("/konsultasi")}
                className="group bg-white text-emerald-600 font-bold px-8 py-4 rounded-xl transition-all duration-300 flex items-center gap-2 shadow-xl hover:shadow-2xl hover:scale-105"
              >
                Konsultasi Gratis
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <Link 
                to="/payment/1"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-emerald-600 transition-all duration-300"
              >
                Lihat Paket Layanan
              </Link>
            </div>
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
        </div>
      </div>
    </div>
  );
}