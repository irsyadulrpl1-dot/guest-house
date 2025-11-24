import { useState, useEffect } from "react";
import { 
  CheckCircle, 
  ArrowRight, 
  TrendingUp, 
  Shield, 
  Award, 
  Home,
  DollarSign,
  BarChart3,
  Zap,
  MessageSquare,
  ChevronDown
} from "lucide-react";

export default function LearnMore() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 py-20 px-6 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 float-animation"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 float-animation" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 float-animation" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Back to Home Button - Moved to top */}
        <div className={`mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <a
            href="/"
            className="inline-flex items-center px-6 py-3 bg-white hover:bg-amber-50 text-amber-600 font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-amber-200"
          >
            <ArrowRight className="h-5 w-5 mr-2 rotate-180" />
            Kembali ke Beranda
          </a>
        </div>

        {/* Hero Section */}
        <section className={`mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Award className="w-4 h-4" />
                #1 Guest House Management Service in Indonesia
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Pelajari Lebih Lanjut Tentang <span className="text-amber-500">Pengelolaan Guest House</span>
              </h1>

              <p className="text-slate-700 text-lg leading-relaxed mb-8">
                Kami membantu pemilik Guest House untuk meningkatkan okupansi, 
                memperbaiki manajemen operasional, dan memaksimalkan profit bulanan.
                Semua dilakukan dengan sistem profesional dan tim yang berpengalaman.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a
                  href="/konsultasi"
                  className="inline-flex items-center justify-center bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Konsultasi Sekarang
                  <ArrowRight className="h-5 w-5 ml-2" />
                </a>
                <a
                  href="/testimoni"
                  className="inline-flex items-center justify-center border-2 border-amber-500 text-amber-600 hover:bg-amber-50 font-bold px-8 py-4 rounded-lg transition-all duration-300"
                >
                  Lihat Testimoni
                </a>
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-slate-100">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-6 text-center transform transition-all duration-300 hover:scale-105">
                    <div className="text-4xl font-bold text-amber-600">95%</div>
                    <div className="text-slate-600 mt-2">Tingkat Okupansi</div>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 text-center transform transition-all duration-300 hover:scale-105">
                    <div className="text-4xl font-bold text-orange-600">24/7</div>
                    <div className="text-slate-600 mt-2">Support Tim</div>
                  </div>
                  <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-6 text-center transform transition-all duration-300 hover:scale-105">
                    <div className="text-4xl font-bold text-amber-600">150+</div>
                    <div className="text-slate-600 mt-2">Properti Dikelola</div>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 text-center transform transition-all duration-300 hover:scale-105">
                    <div className="text-4xl font-bold text-orange-600">5+</div>
                    <div className="text-slate-600 mt-2">Tahun Pengalaman</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className={`mb-20 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Layanan Unggulan Kami</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Solusi komprehensif untuk mengoptimalkan performa guest house Anda
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Optimasi harga harian untuk hasil maksimal",
              "Pengelolaan tamu & kebersihan yang terjadwal",
              "Pemasaran multi-platform (Airbnb, Booking.com, Google Maps)",
              "Perawatan properti secara berkala",
              "Laporan bulanan lengkap & transparan",
              "Tim responsif 24/7 untuk keadaan darurat"
            ].map((item, index) => (
              <div 
                key={index}
                className={`bg-white rounded-xl shadow-md p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center mt-0.5">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <p className="text-slate-700">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Process Section */}
        <section className={`mb-20 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Proses Kerja Kami</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Kami mengikuti proses yang terstruktur untuk memastikan keberhasilan setiap properti
            </p>
          </div>
          
          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-amber-200 transform -translate-y-1/2 z-0"></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {[
                {
                  icon: <Home className="w-6 h-6" />,
                  title: "Survey Properti",
                  description: "Tim kami melakukan survey menyeluruh untuk memahami kondisi dan potensi properti Anda"
                },
                {
                  icon: <BarChart3 className="w-6 h-6" />,
                  title: "Analisis & Strategi",
                  description: "Menganalisis pasar kompetitif dan merancang strategi harga yang optimal"
                },
                {
                  icon: <Zap className="w-6 h-6" />,
                  title: "Implementasi",
                  description: "Melakukan perbaikan properti, optimasi listing, dan peluncuran kampanye pemasaran"
                },
                {
                  icon: <TrendingUp className="w-6 h-6" />,
                  title: "Monitoring & Optimasi",
                  description: "Memantau performa secara berkala dan melakukan penyesuaian untuk hasil maksimal"
                }
              ].map((step, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-6 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 relative"
                  style={{ transitionDelay: `${(index + 1) * 100}ms` }}
                >
                  <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4 relative">
                    <div className="text-amber-500">{step.icon}</div>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-amber-500 rounded-full border-2 border-white"></div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{step.title}</h3>
                  <p className="text-slate-600 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Tabs Section */}
        <section className={`mb-20 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Layanan Kami</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Solusi lengkap untuk semua kebutuhan pengelolaan guest house Anda
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="flex flex-wrap justify-center border-b border-slate-200">
              {[
                "Manajemen Operasional",
                "Pemasaran Digital",
                "Optimasi Harga",
                "Laporan & Analisis"
              ].map((tab, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`px-6 py-4 font-medium transition-all ${
                    activeTab === index 
                      ? 'bg-amber-500 text-white border-b-2 border-amber-600' 
                      : 'bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">
                    {[
                      "Manajemen Operasional Lengkap",
                      "Strategi Pemasaran Digital",
                      "Sistem Optimasi Harga Dinamis",
                      "Laporan Performa Mendalam"
                    ][activeTab]}
                  </h3>
                  <p className="text-slate-600 mb-6">
                    {[
                      "Kami mengelola semua aspek operasional guest house Anda mulai dari check-in/check-out, kebersihan, perawatan, hingga penanganan keluhan tamu.",
                      "Tim pemasaran kami menggunakan strategi multi-platform untuk meningkatkan visibilitas properti Anda di berbagai kanal digital.",
                      "Menggunakan algoritma canggih untuk menyesuaikan harga berdasarkan permintaan pasar, musim, dan acara khusus di sekitar lokasi.",
                      "Laporan bulanan komprehensif yang mencakup okupansi, pendapatan, ulasan tamu, dan saran perbaikan untuk pertumbuhan berkelanjutan."
                    ][activeTab]}
                  </p>
                  <ul className="space-y-3">
                    {[
                      [
                        "Check-in/out otomatis dengan sistem digital",
                        "Jadwal kebersihan terstandarisasi",
                        "Maintenance preventif berkala",
                        "Tim responsif 24/7 untuk keadaan darurat"
                      ],
                      [
                        "Optimasi profil di platform OTA (Online Travel Agent)",
                        "Kampanye iklan tersegmentasi",
                        "Manajemen reputasi dan ulasan online",
                        "Konten visual profesional untuk properti"
                      ],
                      [
                        "Analisis kompetitif harian",
                        "Penyesuaian harga berdasarkan permintaan",
                        "Strategi harga untuk akhir pekan dan hari libur",
                        "Promosi khusus untuk low season"
                      ],
                      [
                        "Dashboard analitik real-time",
                        "Perbandingan performa bulanan",
                        "Analisis demografi tamu",
                        "Forecasting pendapatan berdasarkan tren"
                      ]
                    ][activeTab].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-50 rounded-xl p-6 flex items-center justify-center">
                  <img 
                    src={`https://picsum.photos/seed/service${activeTab}/500/400.jpg`} 
                    alt="Service" 
                    className="rounded-lg shadow-lg w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className={`mb-20 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Mengapa Memilih Kami?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Keunggulan yang membuat kami berbeda dari yang lain
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="w-8 h-8 text-amber-500" />,
                title: "Terpercaya",
                description: "Lebih dari 150 properti telah kami kelola dengan tingkat kepuasan 98%",
                features: ["5+ tahun pengalaman", "Tim profesional tersertifikasi", "Proses transparan"]
              },
              {
                icon: <Zap className="w-8 h-8 text-amber-500" />,
                title: "Efisien",
                description: "Sistem otomatisasi yang mempercepat proses check-in dan check-out",
                features: ["Automated workflow", "Response time < 30 menit", "Digital check-in/out"]
              },
              {
                icon: <DollarSign className="w-8 h-8 text-amber-500" />,
                title: "Profit Maksimal",
                description: "Strategi harga dinamis yang meningkatkan pendapatan hingga 40%",
                features: ["Dynamic pricing algorithm", "Market analysis", "Revenue optimization"]
              }
            ].map((benefit, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{benefit.title}</h3>
                <p className="text-slate-600 mb-4">{benefit.description}</p>
                <ul className="space-y-2">
                  {benefit.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className={`mb-20 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Pertanyaan yang Sering Diajukan</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Temukan jawaban untuk pertanyaan umum tentang layanan kami
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            {[
              {
                question: "Bagaimana sistem pembagian hasil dengan pemilik properti?",
                answer: "Kami menawarkan dua model kerja sama: model bagi hasil dengan persentase 70:30 (70% untuk pemilik, 30% untuk kami) atau model biaya tetap bulanan. Pilihan model dapat disesuaikan dengan kebutuhan dan kondisi properti Anda."
              },
              {
                question: "Apakah saya tetap memiliki kontrol atas properti saya?",
                answer: "Tentu saja. Anda tetap sebagai pemilik properti dengan kontrol penuh atas keputusan strategis. Kami berperan sebagai operator profesional yang menjalankan operasional sehari-hari sesuai kesepakatan bersama."
              },
              {
                question: "Berapa lama waktu yang dibutuhkan untuk melihat peningkatan okupansi?",
                answer: "Rata-rata, klien kami mulai melihat peningkatan okupansi dalam 30-60 hari pertama setelah implementasi lengkap. Namun, hasil dapat bervariasi tergantung pada kondisi awal properti, lokasi, dan faktor musiman."
              },
              {
                question: "Bagaimana jika ada tamu yang bermasalah atau darurat?",
                answer: "Kami memiliki tim respons 24/7 yang siap menangani segala situasi darurat. Setiap properti dilengkapi dengan prosedur darurat yang jelas, dan tim kami terlatih untuk menangani berbagai skenario dengan profesional."
              }
            ].map((faq, index) => (
              <div key={index} className="mb-4 bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between"
                >
                  <h3 className="text-lg font-semibold text-slate-800">{faq.question}</h3>
                  <div className={`text-amber-500 transition-transform duration-300 ${expandedFaq === index ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                <div className={`px-6 overflow-hidden transition-all duration-300 ${expandedFaq === index ? 'py-4 max-h-96' : 'max-h-0'}`}>
                  <p className="text-slate-600">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className={`transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-24 -mb-24"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4">Siap Meningkatkan Pendapatan Properti Anda?</h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Bergabunglah dengan ratusan pemilik properti yang telah meningkatkan pendapatan mereka
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/konsultasi"
                  className="inline-flex items-center justify-center bg-white text-amber-600 font-bold px-8 py-4 rounded-xl hover:bg-amber-50 transition-all duration-300 transform hover:scale-105"
                >
                  Konsultasi Gratis
                  <MessageSquare className="h-5 w-5 ml-2" />
                </a>
                <a
                  href="/paket"
                  className="inline-flex items-center justify-center border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white hover:text-amber-600 transition-all duration-300"
                >
                  Lihat Paket Harga
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        @keyframes float-animation {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .float-animation {
          animation: float-animation 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}