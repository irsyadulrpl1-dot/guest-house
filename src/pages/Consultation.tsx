import ConsultationForm from "../components/ConsultationForm";
import { useState, useEffect } from "react";
import { 
  ArrowLeft, MessageCircle, Clock, Lightbulb, Users, TrendingUp, 
  CheckCircle, Star, ChevronRight, Smartphone, Monitor, DollarSign
} from "lucide-react";

export default function Consultation() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeMetric, setActiveMetric] = useState(0);
  const [counters, setCounters] = useState({
    occupancy: 0,
    revenue: 0,
    satisfaction: 0,
    response: 0,
    properties: 0
  });

  useEffect(() => {
    setIsVisible(true);
    
    // Auto-rotate metrics display
    const interval = setInterval(() => {
      setActiveMetric((prev) => (prev + 1) % 4);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  // Animated counters
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setCounters({
          occupancy: 85,
          revenue: 40,
          satisfaction: 4.8,
          response: 60,
          properties: 150
        });
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 py-16 px-6 relative overflow-hidden">
      {/* Custom styles */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(251, 146, 60, 0.3); }
          50% { box-shadow: 0 0 40px rgba(251, 146, 60, 0.6); }
        }
        
        .float-animation {
          animation: float 6s ease-in-out infinite;
        }
        
        .pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #f59e0b 0%, #f97316 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .glass-effect {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .form-container {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
      `}</style>

      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 float-animation"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 float-animation" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 float-animation" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Back to Home Button */}
      <div className="absolute top-6 left-6 z-20">
        <a
          href="/"
          className="glass-effect inline-flex items-center px-6 py-3 text-amber-600 font-medium rounded-xl shadow-lg hover:bg-amber-50 transition-all duration-300 transform hover:scale-105"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Kembali ke Beranda
        </a>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full mb-8 shadow-2xl transform transition-all duration-700 hover:scale-110 pulse-glow">
            <MessageCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
            Konsultasi <span className="gradient-text">Gratis</span> Pengelolaan Guest House
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Optimalkan okupansi dan profit properti Anda dengan bantuan tim profesional kami.
          </p>
          
          {/* Stats pills below header */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {[
              { icon: <Users className="w-4 h-4" />, text: "150+ Properti Dikelola" },
              { icon: <Star className="w-4 h-4" />, text: "4.9/5 Rating Kepuasan" },
              { icon: <TrendingUp className="w-4 h-4" />, text: "40% Peningkatan Pendapatan" }
            ].map((stat, index) => (
              <div 
                key={index}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md"
                style={{ animationDelay: `${(index + 1) * 200}ms` }}
              >
                <span className="text-amber-500">{stat.icon}</span>
                <span className="text-sm font-medium text-slate-700">{stat.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className={`grid md:grid-cols-3 gap-8 mb-16 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {[
            {
              icon: <Clock className="w-8 h-8" />,
              title: "Respons Cepat",
              description: "Respon dalam 24 jam",
              color: "from-blue-400 to-blue-600"
            },
            {
              icon: <Lightbulb className="w-8 h-8" />,
              title: "Analisis Gratis",
              description: "Evaluasi properti tanpa biaya",
              color: "from-purple-400 to-purple-600"
            },
            {
              icon: <Users className="w-8 h-8" />,
              title: "Tim Berpengalaman",
              description: "Ahli dengan 150+ properti dikelola",
              color: "from-green-400 to-green-600"
            }
          ].map((benefit, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border border-gray-100"
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <span className="text-white">{benefit.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{benefit.title}</h3>
              <p className="text-slate-600">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Form Section - PERFECT PROPORTIONS */}
        <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Mulai Konsultasi Sekarang</h2>
            <p className="text-lg text-slate-600">
              Isi formulir dan tim kami akan segera menghubungi Anda
            </p>
          </div>
          
          {/* Perfectly proportioned form container */}
          <div className="max-w-2xl mx-auto">
            <div className="form-container rounded-2xl p-8 relative overflow-hidden border border-gray-100">
              {/* Subtle decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full -mr-16 -mt-16 opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full -ml-12 -mb-12 opacity-20"></div>
              
              {/* Compact header */}
              <div className="text-center mb-6 relative z-10">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full mb-3 shadow-lg">
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Formulir Konsultasi</h3>
                <p className="text-slate-600 text-sm mt-1">Lengkapi data diri Anda</p>
              </div>
              
              {/* Form with perfect spacing */}
              <div className="relative z-10">
                <ConsultationForm />
              </div>
            </div>
          </div>
        </div>

        {/* Process Section */}
        <div className={`bg-white rounded-2xl shadow-xl p-8 my-16 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-10">Proses Konsultasi</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Isi Formulir", description: "Lengkapi data diri dan properti" },
              { step: "2", title: "Analisis Tim", description: "Tim analisis kebutuhan Anda" },
              { step: "3", title: "Konsultasi", description: "Diskusi solusi via WhatsApp" },
              { step: "4", title: "Implementasi", description: "Mulai optimasi properti" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold shadow-lg">
                  {item.step}
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Metrics Section */}
        <div className={`mb-16 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-10">Hasil Nyata Klien Kami</h2>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              {[
                { metric: "Tingkat Okupansi", value: counters.occupancy, suffix: "%", desc: "Dari 60% menjadi 85%", color: "text-blue-600" },
                { metric: "Pendapatan", value: counters.revenue, suffix: "%", desc: "Peningkatan rata-rata", color: "text-green-600" },
                { metric: "Kepuasan Tamu", value: counters.satisfaction, suffix: "/5", desc: "Rating di platform", color: "text-purple-600" },
                { metric: "Waktu Respons", value: counters.response, suffix: "%", desc: "Pengurangan waktu", color: "text-amber-600" }
              ].map((item, index) => (
                <div 
                  key={index}
                  className={`p-6 rounded-xl text-center transition-all duration-300 ${
                    activeMetric === index ? "bg-gradient-to-br from-amber-50 to-orange-50 border-t-4 border-amber-500 shadow-lg" : "hover:bg-slate-50"
                  }`}
                  onClick={() => setActiveMetric(index)}
                >
                  <div className={`text-4xl font-bold mb-2 ${item.color}`}>
                    {item.value}{item.suffix}
                  </div>
                  <h4 className="font-semibold text-slate-800">{item.metric}</h4>
                  <p className="text-sm text-slate-600 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full mb-4 shadow-lg">
                <span className="text-2xl font-bold text-white">{counters.properties}+</span>
              </div>
              <div className="text-xl font-bold text-slate-800">Properti Dikelola</div>
              <div className="text-slate-600">Dan terus bertambah setiap bulan</div>
            </div>
          </div>
        </div>

        {/* Technology Section */}
        <div className={`mb-16 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-10">Teknologi & Sistem Kami</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Monitor className="w-8 h-8" />,
                title: "Dashboard Analitik",
                description: "Akses real-time data okupansi dan pendapatan",
                color: "from-blue-400 to-blue-600",
                features: ["Real-time data", "Custom reports", "Performance insights"]
              },
              {
                icon: <Smartphone className="w-8 h-8" />,
                title: "Aplikasi Mobile",
                description: "Kelola properti dari mana saja",
                color: "from-green-400 to-green-600",
                features: ["iOS & Android", "Push notifications", "Remote management"]
              },
              {
                icon: <DollarSign className="w-8 h-8" />,
                title: "Dynamic Pricing",
                description: "Harga otomatis berdasarkan permintaan pasar",
                color: "from-purple-400 to-purple-600",
                features: ["AI-powered", "Market analysis", "Revenue optimization"]
              }
            ].map((tech, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border border-gray-100">
                <div className={`h-2 bg-gradient-to-r ${tech.color}`}></div>
                <div className="p-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${tech.color} rounded-full flex items-center justify-center mb-4`}>
                    <span className="text-white">{tech.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{tech.title}</h3>
                  <p className="text-slate-600 mb-4">{tech.description}</p>
                  <ul className="space-y-2">
                    {tech.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className={`transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-24 -mb-24"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4">Siap Meningkatkan Pendapatan Properti Anda?</h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Bergabunglah dengan ratusan pemilik properti yang telah meningkatkan pendapatan mereka
              </p>
              <button className="bg-white text-amber-600 font-bold px-8 py-4 rounded-xl hover:bg-amber-50 transition-all duration-300 inline-flex items-center gap-2 transform hover:scale-105 shadow-xl">
                Mulai Konsultasi Gratis
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}