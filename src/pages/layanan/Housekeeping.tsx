import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Shield, Sparkles } from 'lucide-react'; // Import ikon yang diperlukan

const Housekeeping: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-6 relative overflow-hidden">
      {/* Background Effects - Efek latar belakang yang konsisten */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Back to Home Button - Tombol kembali yang konsisten */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-700 to-slate-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl hover:from-slate-600 hover:to-slate-500 transition-all mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          Kembali ke Beranda
        </Link>

        {/* Hero Section - Desain ulang dengan tema gelap */}
        <section className="text-center mb-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
              <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                'Housekeeping Profesional' ... <span className="block">Biarkan Kami yang Urus.</span>
              </span>
            </h1>
            <p className="mt-6 text-xl text-slate-300">
              Kami siap menjaga kebersihan dan kenyamanan properti Anda hingga ke detail terkecil.
            </p>
            
            {/* Tombol CTA - Gaya yang lebih modern */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/konsultasi"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-md text-slate-900 bg-yellow-300 hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-yellow-300 transition-all duration-300 transform hover:scale-105"
              >
                Tingkatkan Standar Kebersihan Sekarang
              </Link>
              <Link
                to="/schedule-survey"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border-2 border-white text-lg font-bold rounded-md text-white hover:bg-white hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-white transition-all duration-300 transform hover:scale-105"
              >
                Jadwalkan Inspeksi Gratis
              </Link>
            </div>
          </div>
        </section>

        {/* Info Boxes Section - Desain ulang dengan tema gelap dan border premium */}
        <section className="mb-16">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Kotak 1 */}
            <div className="group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 rounded-3xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300">
              {/* Subtle Premium Border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-700/20 via-transparent to-amber-700/20 p-[1px] -z-10">
                <div className="w-full h-full rounded-3xl bg-slate-900/90"></div>
              </div>
              <div className="relative z-10 text-center">
                <div className="flex-shrink-0 mx-auto w-16 h-16 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center text-2xl font-bold mb-4 group-hover:bg-amber-500/30 transition-colors">
                  <Clock className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Tim Terlatih & Tersedia</h3>
                <p className="text-slate-300">
                  Staf housekeeping profesional kami siap menjaga kebersihan properti Anda kapan saja.
                </p>
              </div>
            </div>

            {/* Kotak 2 */}
            <div className="group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 rounded-3xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300">
              {/* Subtle Premium Border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-700/20 via-transparent to-amber-700/20 p-[1px] -z-10">
                <div className="w-full h-full rounded-3xl bg-slate-900/90"></div>
              </div>
              <div className="relative z-10 text-center">
                <div className="flex-shrink-0 mx-auto w-16 h-16 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center text-2xl font-bold mb-4 group-hover:bg-amber-500/30 transition-colors">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Standar Tertinggi</h3>
                <p className="text-slate-300">
                  Kami berkomitmen pada protokol kebersihan yang ketat untuk memastikan kenyamanan dan kesehatan tamu.
                </p>
              </div>
            </div>

            {/* Kotak 3 */}
            <div className="group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 rounded-3xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300">
              {/* Subtle Premium Border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-700/20 via-transparent to-amber-700/20 p-[1px] -z-10">
                <div className="w-full h-full rounded-3xl bg-slate-900/90"></div>
              </div>
              <div className="relative z-10 text-center">
                <div className="flex-shrink-0 mx-auto w-16 h-16 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center text-2xl font-bold mb-4 group-hover:bg-amber-500/30 transition-colors">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Peralatan Modern</h3>
                <p className="text-slate-300">
                  Menggunakan peralatan terkini dan produk ramah lingkungan untuk hasil bersih yang maksimal.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer Sederhana - Disesuaikan dengan tema gelap */}
      <footer className="bg-black/50 backdrop-blur-sm border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <p className="text-slate-400 text-sm">
              © 2023 Guest House Pro. All rights reserved.
            </p>
            <nav className="flex space-x-6">
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors duration-200">Tentang</a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors duration-200">Layanan</a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors duration-200">Kontak</a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Housekeeping;