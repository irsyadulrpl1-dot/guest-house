import { Calendar, Clock, MapPin, Users, CheckCircle, Star, Phone, Mail, ArrowRight, TrendingUp, Home, Award, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

// Komponen untuk statistik
const StatsSection = () => {
  const stats = [
    { number: "500+", label: "Properti Disurvey" },
    { number: "85%", label: "Tingkat Kepuasan" },
    { number: "42%", label: "Rata-rata Peningkatan Pendapatan" },
    { number: "24 Jam", label: "Respons Cepat" }
  ];

  return (
    <div className="grid md:grid-cols-4 gap-6 mb-16">
      {stats.map((stat, index) => (
        <div key={index} className="bg-slate-800/50 backdrop-blur-md p-6 rounded-xl border border-slate-700 text-center">
          <div className="text-3xl font-bold text-amber-400 mb-2">{stat.number}</div>
          <div className="text-slate-300">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

// Komponen untuk daftar fitur survey
const SurveyFeatures = () => {
  const features = [
    { icon: <MapPin className="w-5 h-5" />, text: "Analisis lokasi & kompetitor terdekat" },
    { icon: <Home className="w-5 h-5" />, text: "Audit kondisi fasilitas & kamar" },
    { icon: <TrendingUp className="w-5 h-5" />, text: "Prediksi potensi pendapatan" },
    { icon: <Users className="w-5 h-5" />, text: "Estimasi okupansi setelah strategi" },
    { icon: <Award className="w-5 h-5" />, text: "Rekomendasi langkah praktis" },
    { icon: <CheckCircle className="w-5 h-5" />, text: "Analisis gap pasar" }
  ];

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {features.map((item, index) => (
        <div key={index} className="flex items-start gap-3">
          <span className="text-amber-400 mt-1">{item.icon}</span>
          <span className="text-slate-300">{item.text}</span>
        </div>
      ))}
    </div>
  );
};

// Komponen untuk tab proses survey
const ProcessTab = () => {
  const processSteps = [
    { step: "1", title: "Jadwalkan Survey", desc: "Isi formulir dan pilih tanggal yang tersedia" },
    { step: "2", title: "Tim Datang", desc: "Tim profesional kami akan mengunjungi properti Anda" },
    { step: "3", title: "Analisis Lengkap", desc: "Kami melakukan evaluasi menyeluruh terhadap properti Anda" },
    { step: "4", title: "Laporan Hasil", desc: "Terima laporan lengkap dengan rekomendasi strategi" }
  ];

  return (
    <div className="space-y-6">
      {processSteps.map((item, index) => (
        <div key={index} className="flex gap-4">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">
            {item.step}
          </div>
          <div>
            <h3 className="font-bold text-lg mb-1">{item.title}</h3>
            <p className="text-slate-400">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

// Komponen untuk tab manfaat
const BenefitsTab = () => {
  const benefits = [
    "Identifikasi area yang perlu diperbaiki",
    "Strategi pricing yang optimal",
    "Meningkatkan okupansi hingga 40%",
    "Mengoptimalkan operasional harian",
    "Meningkatkan kepuasan tamu",
    "Maksimalkan ROI properti Anda"
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {benefits.map((benefit, index) => (
        <div key={index} className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
          <span className="text-slate-300">{benefit}</span>
        </div>
      ))}
    </div>
  );
};

// Komponen untuk tab testimoni
const TestimonialsTab = () => {
  const testimonials = [
    {
      name: "Budi Santoso",
      property: "Villa Batu",
      text: "Setelah survey dan menerapkan rekomendasi, okupansi villa kami meningkat dari 60% menjadi 85% dalam 3 bulan!",
      rating: 5
    },
    {
      name: "Siti Nurhaliza",
      property: "Guest House Jogja",
      text: "Tim sangat profesional dan memberikan insight yang berharga. Pendapatan kami naik 35% setelah 6 bulan.",
      rating: 5
    }
  ];

  return (
    <div className="space-y-6">
      {testimonials.map((testimonial, index) => (
        <div key={index} className="bg-slate-700/30 p-6 rounded-xl">
          <div className="flex items-center gap-1 mb-3">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="text-slate-300 mb-4 italic">"{testimonial.text}"</p>
          <div>
            <div className="font-bold">{testimonial.name}</div>
            <div className="text-sm text-slate-400">{testimonial.property}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Komponen untuk form pemesanan
const ScheduleForm = () => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700 shadow-xl">
      <h2 className="text-2xl font-bold text-amber-400 mb-6">Jadwalkan Survey Anda</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Nama Lengkap</label>
          <input type="text" className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:border-amber-400 text-white" placeholder="Nama Anda" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
          <input type="email" className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:border-amber-400 text-white" placeholder="email@example.com" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Nomor Telepon</label>
          <input type="tel" className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:border-amber-400 text-white" placeholder="+62 812-3456-7890" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Properti</label>
          <select className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:border-amber-400 text-white">
            <option>Villa</option>
            <option>Guest House</option>
            <option>Hotel</option>
            <option>Apartemen</option>
            <option>Lainnya</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Preferensi Tanggal</label>
          <input type="date" className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:border-amber-400 text-white" />
        </div>
        <button className="w-full bg-gradient-to-r from-amber-500 to-red-600 hover:from-amber-600 hover:to-red-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2">
          <Calendar className="w-5 h-5" />
          Jadwalkan Survey Sekarang
        </button>
      </div>
    </div>
  );
};

// Komponen untuk informasi kontak
const ContactInfo = () => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700 shadow-xl">
      <h2 className="text-2xl font-bold text-amber-400 mb-6">Butuh Bantuan?</h2>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Phone className="w-5 h-5 text-amber-400" />
          <span>+62 21 1234 5678</span>
        </div>
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-amber-400" />
          <span>survey@propertikami.com</span>
        </div>
        <div className="flex items-center gap-3">
          <Clock className="w-5 h-5 text-amber-400" />
          <span>Senin - Jumat: 09:00 - 18:00</span>
        </div>
      </div>
    </div>
  );
};

// Komponen untuk FAQ
const FAQSection = () => {
  const faqs = [
    {
      q: "Apakah survey benar-benar gratis?",
      a: "Ya, survey kami sepenuhnya gratis tanpa biaya tersembunyi."
    },
    {
      q: "Berapa lama proses survey?",
      a: "Survey biasanya memakan waktu 1-2 jam tergantung ukuran properti."
    },
    {
      q: "Kapan saya akan menerima laporan?",
      a: "Laporan lengkap akan dikirimkan dalam 3-5 hari kerja setelah survey."
    }
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700 shadow-xl">
      <h2 className="text-2xl font-bold text-amber-400 mb-6">Pertanyaan Umum</h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b border-slate-700 pb-4 last:border-0">
            <h3 className="font-medium text-white mb-2">{faq.q}</h3>
            <p className="text-slate-400 text-sm">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Komponen utama
export default function ScheduleSurvey() {
  const [activeTab, setActiveTab] = useState("process");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 text-white">
      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-800 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-slate-800 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-400 to-red-600 rounded-full mb-6 shadow-2xl">
              <Calendar className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Jadwalkan <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-red-500">Survey Gratis</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Tim profesional kami akan mengunjungi properti Anda dan memberikan analisis lengkap mengenai potensi pendapatan & strategi operasional yang tepat.
            </p>
          </div>

          {/* Stats Section */}
          <StatsSection />
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2">
              {/* Survey Features */}
              <div className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl border border-slate-700 shadow-xl mb-8">
                <h2 className="text-2xl font-bold text-amber-400 mb-6 flex items-center gap-3">
                  <FileText className="w-6 h-6" />
                  Apa yang Termasuk dalam Survey?
                </h2>
                <SurveyFeatures />
              </div>

              {/* Tabs Section */}
              <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700 shadow-xl overflow-hidden">
                <div className="flex border-b border-slate-700">
                  {["process", "benefits", "testimonials"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                        activeTab === tab
                          ? "bg-slate-700/50 text-amber-400 border-b-2 border-amber-400"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {tab === "process" ? "Proses Survey" : tab === "benefits" ? "Manfaat" : "Testimoni"}
                    </button>
                  ))}
                </div>

                <div className="p-8">
                  {activeTab === "process" && <ProcessTab />}
                  {activeTab === "benefits" && <BenefitsTab />}
                  {activeTab === "testimonials" && <TestimonialsTab />}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              <ScheduleForm />
              <ContactInfo />
              <FAQSection />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <Link to="/" className="text-slate-400 hover:text-white transition flex items-center gap-2">
              <ArrowRight className="w-4 h-4 rotate-180" />
              Kembali ke Beranda
            </Link>
          </div>
          <div className="text-slate-500 text-sm">
            © 2023 Property Management. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}