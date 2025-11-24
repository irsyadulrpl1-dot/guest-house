// src/pages/perusahaan/tentang-kami.tsx
import { Link } from "react-router-dom";
import { ArrowLeft, Star, Users, Award, Target, Check, ArrowRight, Globe, Lightbulb, Heart, Shield, Building, TrendingUp, MessageSquare, Clock, Briefcase } from "lucide-react";
import { useState, useEffect } from "react";

// Type definitions untuk memastikan type safety
interface TabContent {
  vision?: string;
  mission?: string[];
  description?: string;
  commitments?: string[];
  achievements?: string[];
}

interface Tab {
  title: string;
  content: TabContent;
}

export default function TentangKami() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const milestones = [
    { year: "2018", title: "Berdiri", description: "Memulai perjalanan dengan 1 properti" },
    { year: "2019", title: "Ekspansi", description: "Mengelola 10+ properti di Jakarta" },
    { year: "2020", title: "Digitalisasi", description: "Meluncurkan platform manajemen properti" },
    { year: "2021", title: "Pertumbuhan", description: "Mencapai 50+ properti di 5 kota" },
    { year: "2022", title: "Inovasi", description: "Implementasi AI untuk optimasi pendapatan" },
    { year: "2023", title: "Keunggulan", description: "Melayani 100+ properti dengan rating 4.9+" }
  ];

  const values = [
    {
      icon: Heart,
      title: "Pelanggan Utama",
      description: "Kami selalu mengutamakan kepuasan pelanggan dan tamu dalam setiap keputusan"
    },
    {
      icon: Shield,
      title: "Integritas",
      description: "Transparansi dan kejujuran adalah fondasi bisnis kami"
    },
    {
      icon: Lightbulb,
      title: "Inovasi",
      description: "Terus berinovasi untuk memberikan solusi terbaik dengan teknologi terkini"
    },
    {
      icon: Globe,
      title: "Keberlanjutan",
      description: "Berkomitmen pada praktik bisnis yang berkelanjutan dan ramah lingkungan"
    }
  ];

  const tabs: Tab[] = [
    {
      title: "Visi & Misi",
      content: {
        vision: "Menjadi penyedia layanan manajemen properti terdepan di Indonesia yang menghadirkan nilai maksimal bagi pemilik properti dan pengalaman tak terlupakan bagi tamu.",
        mission: [
          "Mengoptimalkan performa properti melalui teknologi dan tim profesional",
          "Meningkatkan kepuasan tamu dengan layanan perhotelan berstandar internasional",
          "Memberikan transparansi dan akuntabilitas dalam setiap aspek manajemen",
          "Membangun kemitraan jangka panjang berdasarkan kepercayaan dan hasil nyata"
        ]
      }
    },
    {
      title: "Komitmen Kami",
      content: {
        description: "Kami berkomitmen untuk memberikan layanan terbaik dengan standar tertinggi:",
        commitments: [
          "Waktu respons kurang dari 30 menit untuk setiap permintaan",
          "Laporan bulanan yang transparan dan detail",
          "Jaminan kepuasan atau uang kembali",
          "Tim profesional yang tersertifikasi dan berpengalaman",
          "Teknologi terkini untuk monitoring dan optimasi",
          "Dukungan 24/7 untuk keadaan darurat"
        ]
      }
    },
    {
      title: "Pencapaian",
      content: {
        description: "Berbagai pencapaian yang telah kami raih dalam perjalanan kami:",
        achievements: [
          "100+ properti dikelola di 10+ kota besar Indonesia",
          "Rating rata-rata 4.9+ dari 10.000+ tamu",
          "Peningkatan okupansi rata-rata 40% untuk klien kami",
          "Penghargaan sebagai Layanan Manajemen Properti Terbaik 2022",
          "Pertumbuhan pendapatan rata-rata 60% dalam 6 bulan pertama",
          "Tingkat kepuasan klien 98%"
        ]
      }
    }
  ];

  // Helper functions untuk type safety
  const getCurrentTab = (): Tab => tabs[activeTab] ?? tabs[0];
  const getTabContent = (): TabContent => getCurrentTab().content;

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
            <Building className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-medium">Tentang Guest House Pro</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Menghidupkan Properti, Menghadirkan Keuntungan
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Kami adalah tim profesional yang berdedikasi untuk menghidupkan properti Anda dan menghadirkan keuntungan melalui layanan manajemen terpadu
          </p>
        </div>

        {/* About Section */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "300ms" }}>
          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Cerita Kami</h2>
                <p className="text-slate-300 mb-4 leading-relaxed">
                  Guest House Pro didirikan pada tahun 2018 dengan visi untuk membantu pemilik properti 
                  memaksimalkan potensi investasi mereka melalui manajemen profesional. Kami memulai dengan 
                  mengelola satu properti kecil dan kini telah berkembang menjadi mitra tepercaya untuk lebih 
                  dari 100 properti di seluruh Indonesia.
                </p>
                <p className="text-slate-300 mb-4 leading-relaxed">
                  Kami menggabungkan teknologi terkini dengan sentuhan personal untuk memberikan pengalaman 
                  terbaik bagi pemilik properti dan tamu. Tim kami terdiri dari para ahli di bidang perhotelan, 
                  teknologi, dan manajemen bisnis yang berkomitmen untuk memberikan hasil terukur.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Dengan pendekatan berbasis data dan fokus pada kepuasan tamu, kami telah membantu 
                  klien kami meningkatkan okupansi hingga 40% dan pendapatan hingga 60% dalam 6 bulan pertama.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-700/50 p-6 rounded-xl text-center">
                  <Users className="w-10 h-10 text-blue-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold">100+</div>
                  <div className="text-sm text-slate-400">Properti Dikelola</div>
                </div>
                <div className="bg-slate-700/50 p-6 rounded-xl text-center">
                  <Star className="w-10 h-10 text-amber-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold">4.9+</div>
                  <div className="text-sm text-slate-400">Rating Rata-rata</div>
                </div>
                <div className="bg-slate-700/50 p-6 rounded-xl text-center">
                  <Target className="w-10 h-10 text-green-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold">40%</div>
                  <div className="text-sm text-slate-400">Peningkatan Okupansi</div>
                </div>
                <div className="bg-slate-700/50 p-6 rounded-xl text-center">
                  <Award className="w-10 h-10 text-purple-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold">5+</div>
                  <div className="text-sm text-slate-400">Tahun Pengalaman</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "400ms" }}>
          <h2 className="text-3xl font-bold mb-8 text-center">Nilai-Nilai Kami</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-slate-800/70 transition-all hover:shadow-xl group">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-slate-400 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs Section */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "500ms" }}>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden">
            <div className="flex flex-wrap justify-center border-b border-slate-700">
              {tabs.map((tab, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`px-6 py-4 font-medium transition-all ${
                    activeTab === index 
                      ? 'bg-blue-500 text-white border-b-2 border-blue-600' 
                      : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
                  }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>
            
            <div className="p-8">
              {activeTab === 0 && (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-blue-400">Visi Kami</h3>
                    <p className="text-slate-300 leading-relaxed mb-6">
                      {getTabContent().vision}
                    </p>
                    
                    <h3 className="text-2xl font-bold mb-4 text-purple-400">Misi Kami</h3>
                    <ul className="space-y-3">
                      {getTabContent().mission?.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-slate-700/50 rounded-2xl p-8 flex items-center justify-center">
                    <div className="text-center">
                      <Globe className="w-24 h-24 text-blue-400 mx-auto mb-4" />
                      <div className="text-2xl font-bold text-blue-400">Nasional</div>
                      <div className="text-slate-400">Melayani seluruh Indonesia</div>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 1 && (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-green-400">Komitmen Kami</h3>
                    <p className="text-slate-300 leading-relaxed mb-6">
                      {getTabContent().description}
                    </p>
                    <ul className="space-y-3">
                      {getTabContent().commitments?.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Shield className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-slate-700/50 rounded-2xl p-8 flex items-center justify-center">
                    <div className="text-center">
                      <Clock className="w-24 h-24 text-green-400 mx-auto mb-4" />
                      <div className="text-2xl font-bold text-green-400">24/7</div>
                      <div className="text-slate-400">Dukungan selalu tersedia</div>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 2 && (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-amber-400">Pencapaian Kami</h3>
                    <p className="text-slate-300 leading-relaxed mb-6">
                      {getTabContent().description}
                    </p>
                    <ul className="space-y-3">
                      {getTabContent().achievements?.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Award className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-slate-700/50 rounded-2xl p-8 flex items-center justify-center">
                    <div className="text-center">
                      <TrendingUp className="w-24 h-24 text-amber-400 mx-auto mb-4" />
                      <div className="text-2xl font-bold text-amber-400">60%</div>
                      <div className="text-slate-400">Pertumbuhan rata-rata</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Milestones Section */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "600ms" }}>
          <h2 className="text-3xl font-bold mb-8 text-center">Perjalanan Kami</h2>
          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl font-bold text-amber-400 mb-2">{milestone.year}</div>
                  <h3 className="font-semibold mb-1">{milestone.title}</h3>
                  <p className="text-slate-400 text-sm">{milestone.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className={`text-center ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "700ms" }}>
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-8 rounded-3xl border border-blue-500/30">
            <h2 className="text-3xl font-bold mb-4">Bergabung dengan Kami</h2>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Mari wujudkan potensi penuh properti Anda bersama tim profesional yang berpengalaman
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                to="/kontak"
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                Hubungi Kami
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/perusahaan/karir"
                className="px-8 py-4 bg-slate-700/50 rounded-xl font-bold hover:bg-slate-700/70 transition-all flex items-center gap-2"
              >
                <Briefcase className="w-5 h-5" />
                Karir
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}