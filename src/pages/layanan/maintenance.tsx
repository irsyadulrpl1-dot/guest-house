import { Link } from "react-router-dom";
import { Check, ArrowLeft, Star, Users, FileText, Crown, Search, BarChart3, Target, Zap, Award, Eye, ArrowRight, Wrench, PaintBucket, Droplets, Lightbulb, Shield, Clock, AlertCircle, WrenchIcon, Home, Settings, WrenchIcon as Tool } from "lucide-react";
import { useState, useEffect } from "react";

interface MaintenancePackage {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlights: string[];
  gradient: string;
  recommended?: boolean;
  icon: React.ElementType;
  emergency?: boolean;
}

export default function Maintenance() {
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

  const packages: MaintenancePackage[] = [
    {
      name: "Basic Maintenance",
      price: "Rp 1.500.000/bulan",
      description: "Perawatan rutin untuk menjaga kondisi properti tetap optimal",
      features: [
        "Inspection Bulanan",
        "Cleaning & Minor Repairs",
        "AC Maintenance",
        "Plumbing Check",
        "Electrical Safety Check",
        "Garden Maintenance",
        "Monthly Report",
      ],
      highlights: [
        "Ideal untuk properti kecil",
        "Preventive maintenance",
        "Cocok untuk 1-3 unit"
      ],
      gradient: "from-green-500 to-green-600",
      icon: Wrench
    },
    {
      name: "Comprehensive Care",
      price: "Rp 3.500.000/bulan",
      description: "Layanan perawatan lengkap dengan emergency support 24/7",
      features: [
        "Semua Fitur Basic",
        "Emergency Support 24/7",
        "Deep Cleaning Quarterly",
        "Painting Touch-up",
        "Appliance Maintenance",
        "Pest Control Service",
        "Pool Maintenance (jika ada)",
        "Dedicated Technician",
      ],
      highlights: [
        "Support darurat 24 jam",
        "Coverage semua fasilitas",
        "Priority response time"
      ],
      gradient: "from-blue-500 to-blue-600",
      recommended: true,
      icon: Shield
    },
    {
      name: "Premium Plus",
      price: "Rp 6.000.000/bulan",
      description: "Solusi maintenance premium untuk properti eksklusif dengan guarantee",
      features: [
        "Semua Fitur Comprehensive",
        "On-site Technician Full Time",
        "Renovation & Upgrade Planning",
        "Inventory Management",
        "Vendor Management",
        "Quality Assurance Weekly",
        "Guest Feedback Integration",
        "SLA Guarantee 99%",
      ],
      highlights: [
        "On-site dedicated team",
        "Proactive problem solving",
        "Complete peace of mind"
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
Halo, saya tertarik dengan layanan Maintenance:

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
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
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
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-full border border-green-500/30">
            <Wrench className="w-5 h-5 text-green-400" />
            <span className="text-sm font-medium">Professional Property Maintenance</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Maintenance Terpercaya
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Jaga properti Anda tetap prima dengan layanan maintenance profesional dan terpercaya
          </p>
          <div className="flex items-center justify-center gap-8 text-slate-400">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-green-400" />
              <span>Response 2 Jam</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400" />
              <span>4.9+ Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              <span>150+ Properti</span>
            </div>
          </div>
        </div>

        {/* What is Maintenance Section */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "300ms" }}>
          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
            <h2 className="text-3xl font-bold mb-6 text-center">Mengapa Maintenance Penting?</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-slate-300 mb-4 leading-relaxed">
                  Property maintenance yang rutin adalah investasi penting untuk menjaga nilai properti, 
                  mencegah kerusakan mahal, dan memastikan kenyamanan tamu. Dengan perawatan preventif, 
                  Anda dapat menghindari biaya perbaikan darurat yang tidak terduga.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  Tim profesional kami siap memberikan layanan maintenance terbaik dengan standar 
                  internasional, menggunakan peralatan modern dan sistem terstruktur untuk memastikan 
                  properti Anda selalu dalam kondisi optimal.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-700/50 p-4 rounded-xl text-center">
                  <Home className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold">99%</div>
                  <div className="text-sm text-slate-400">Uptime Guarantee</div>
                </div>
                <div className="bg-slate-700/50 p-4 rounded-xl text-center">
                  <Target className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold">30%</div>
                  <div className="text-sm text-slate-400">Cost Reduction</div>
                </div>
                <div className="bg-slate-700/50 p-4 rounded-xl text-center">
                  <Zap className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-sm text-slate-400">Emergency Support</div>
                </div>
                <div className="bg-slate-700/50 p-4 rounded-xl text-center">
                  <Award className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold">5+</div>
                  <div className="text-sm text-slate-400">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "400ms" }}>
          <h2 className="text-3xl font-bold mb-8 text-center">Layanan Maintenance Kami</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: Droplets,
                title: "Plumbing",
                description: "Perbaikan dan maintenance sistem pipa & sanitasi",
                features: ["Pipe Repair", "Drain Cleaning", "Water Heater", "Faucet Fix"]
              },
              {
                icon: Lightbulb,
                title: "Electrical",
                description: "Maintenance sistem listrik dan penerangan",
                features: ["Wiring Check", "Lighting", "Circuit Breaker", "Safety Audit"]
              },
              {
                icon: Settings,
                title: "AC & HVAC",
                description: "Service rutin AC dan sistem ventilasi",
                features: ["AC Cleaning", "Filter Change", "Gas Refill", "Duct Cleaning"]
              },
              {
                icon: PaintBucket,
                title: "General Repair",
                description: "Perbaikan umum dan renovasi minor",
                features: ["Painting", "Carpentry", "Tiling", "Locks & Keys"]
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-slate-800/70 transition-all hover:shadow-xl group">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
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

        {/* Emergency Services */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "450ms" }}>
          <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 p-8 rounded-3xl border border-red-500/30">
            <div className="text-center">
              <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">Emergency Service 24/7</h2>
              <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
                Kebocoran, listrik mati, atau masalah darurat lainnya? Tim kami siap membantu 24 jam sehari, 7 hari seminggu
              </p>
              <div className="flex items-center justify-center gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-400">2 Jam</div>
                  <div className="text-sm text-slate-400">Response Time</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400">24/7</div>
                  <div className="text-sm text-slate-400">Available</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">100%</div>
                  <div className="text-sm text-slate-400">Guaranteed</div>
                </div>
              </div>
            </div>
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
                  ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-2 border-blue-500/50 shadow-2xl scale-105' 
                  : 'bg-slate-800/50 backdrop-blur-sm border border-white/10'
              } p-6 rounded-2xl hover:shadow-xl transition-all`}>
                {pkg.recommended && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="px-4 py-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full text-xs font-bold">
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
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700' 
                      : `bg-gradient-to-r ${pkg.gradient} hover:opacity-90`
                  }`}
                >
                  Pilih Paket
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "600ms" }}>
          <h2 className="text-3xl font-bold mb-8 text-center">Proses Kerja Kami</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Inspection", desc: "Survey awal & identifikasi masalah", icon: Search },
              { step: 2, title: "Planning", desc: "Buat rencana maintenance yang sesuai", icon: BarChart3 },
              { step: 3, title: "Execution", desc: "Implementasi perbaikan & maintenance", icon: Tool },
              { step: 4, title: "Monitoring", desc: "Monitoring berkala & preventive check", icon: Eye }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="w-8 h-8 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold">
                  {item.step}
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form Section */}
        <div className={`mb-16 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "700ms" }}>
          <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 rounded-3xl border border-white/10">
            <h2 className="text-3xl font-bold mb-6 text-center">Butuh Bantuan Maintenance?</h2>
            <p className="text-center text-slate-300 mb-8">
              Konsultasikan kebutuhan maintenance properti Anda dan dapatkan solusi terbaik dari tim kami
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
                        formErrors.name ? 'border-red-500' : 'border-transparent focus:border-green-500/50'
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
                        formErrors.phone ? 'border-red-500' : 'border-transparent focus:border-green-500/50'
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
                        formErrors.email ? 'border-red-500' : 'border-transparent focus:border-green-500/50'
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
                        formErrors.property ? 'border-red-500' : 'border-transparent focus:border-green-500/50'
                      }`}
                      value={formData.property}
                      onChange={handleInputChange}
                    />
                    {formErrors.property && <p className="text-red-400 text-sm mt-1">{formErrors.property}</p>}
                  </div>

                  <textarea
                    name="message"
                    placeholder="Jelaskan masalah maintenance yang Anda hadapi (opsional)"
                    className="w-full p-4 rounded-xl text-white outline-none h-32 resize-none transition-all bg-slate-700/50 focus:bg-slate-700/70 border border-transparent focus:border-green-500/50"
                    value={formData.message}
                    onChange={handleInputChange}
                  ></textarea>
                </div>
              </div>
              
              <div className="flex flex-col justify-center">
                <div className="bg-slate-700/50 p-6 rounded-xl mb-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <WrenchIcon className="w-5 h-5 text-green-400" />
                    Yang Akan Anda Dapatkan:
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-400 mt-0.5" />
                      <span className="text-slate-300">Free initial inspection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-400 mt-0.5" />
                      <span className="text-slate-300">Custom maintenance plan</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-400 mt-0.5" />
                      <span className="text-slate-300">Transparent pricing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-400 mt-0.5" />
                      <span className="text-slate-300">Regular maintenance reports</span>
                    </li>
                  </ul>
                </div>
                
                <button
                  className={`w-full font-bold px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-[1.02] transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-blue-600 ${
                    isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                  onClick={() => handleWhatsApp("Maintenance Consultation")}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>Memproses...</>
                  ) : (
                    <>
                      Konsultasi Maintenance
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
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
                name: "Andi Pratama",
                property: "Villa Bali",
                text: "Maintenance team sangat profesional. AC selalu bersih dan properti terawat dengan baik.",
                rating: 5
              },
              {
                name: "Maya Sari",
                property: "Guest House Yogyakarta",
                text: "Emergency response sangat cepat! Kebocoran pipa selesai dalam 2 jam. Highly recommended!",
                rating: 5
              },
              {
                name: "Rudi Hermawan",
                property: "Apartment Surabaya",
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
        <div className={`text-center ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`} style={{ transition: "all 0.5s ease-out", transitionDelay: "900ms" }}>
          <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 p-8 rounded-3xl border border-green-500/30">
            <h2 className="text-3xl font-bold mb-4">Jaga Properti Anda Tetap Prima</h2>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Bergabung dengan 150+ pemilik properti yang mempercayakan maintenance kepada tim profesional kami
            </p>
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => handleWhatsApp("Emergency Service")}
                className="px-8 py-4 bg-gradient-to-r from-red-500 to-orange-600 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
              >
                <AlertCircle className="w-5 h-5" />
                Emergency Service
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