import { Link } from "react-router-dom";
import { Star, Quote, ArrowLeft } from 'lucide-react'; // <-- TAMBAHKAN ArrowLeft

// --- 1. PISAHKAN DATA DARI UI ---
// Data testimoni disimpan dalam array, memudahkan penambahan atau pengubahan di masa depan.
const testimonialsData = [
  {
    id: 1,
    name: "Tuan Steven",
    title: "Pemilik Guest House Premium",
    content: "Guest house saya awalnya seperti rumah kosong: sepi, berdebu, dan mulai rusak. Setelah 3 bulan dikelola tim ini, tiba-tiba penuh setiap akhir pekan. Rating naik ke 4.8 dan properti terasa hidup kembali.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=32",
    highlight: "Okupansi: 35% → 92% dalam 3 bulan",
  },
  {
    id: 2,
    name: "Nyanya Putri",
    title: "Manajer Villa di Bali",
    content: "Tim yang sangat profesional dan responsif. Mereka mengurus semuanya dari housekeeping hingga maintenance, sehingga saya bisa fokus pada pengembangan bisnis tanpa khawatir.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=47",
    highlight: "Pendapatan Naik 68% YoY",
  },
  {
    id: 3,
    name: "Bapak Budi",
    title: "Pemilik Kos-Kosan Modern",
    content: "Sistem yang mereka bawa sangat modern dan memudahkan saya dalam mengelola puluhan kamar. Komunikasi dengan penyewa jadi lebih efektif dan transparan.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=68",
    highlight: "Tingkat Kehadiran: 98%",
  },
  {
    id: 4,
    name: "Andi Kusuma",
    title: "Investor Properti",
    content: "Model bagi hasil yang adil dan transparan. Laporan keuangan selalu tepat waktu dan detail. Ini adalah partner bisnis yang bisa dipercaya untuk jangka panjang.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=11",
    highlight: "ROI Tercapai dalam 8 Bulan",
  },
  {
    id: 5,
    name: "Sarah Wijaya",
    title: "Owner Villa Keluarga",
    content: "Saya tidak perlu repot lagi mengurusi tamu dan kebersihan. Semua dihandle dengan sangat baik. Saya bisa fokus pada hal lain sambil pendapatan terus mengalir. Highly recommended!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=26",
    highlight: "Waktu Luang Bertambah 20 Jam/Minggu",
  },
  {
    id: 6,
    name: "Dewi Lestari",
    title: "Pemilik 3 Unit Apartemen",
    content: "Dari awal saya sudah dibantu untuk melakukan audit dan revitalisasi. Hasilnya melebihi ekspektasi. Prosesnya mudah dan timnya sangat kooperatif.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=5",
    highlight: "Rating Rata-rata 4.9 Bintang",
  },
];

// --- PERBAIKAN: Definisikan tipe props untuk TestimonialCard ---
interface TestimonialCardProps {
  name: string;
  title: string;
  content: string;
  rating: number;
  avatar: string;
  highlight: string;
}

// --- 2. BUAT KOMPONEN KARTU TESTIMONI YANG REUSABLE ---
// Komponen ini akan digunakan untuk setiap item di dalam array testimonialsData
const TestimonialCard = ({ name, title, content, rating, avatar, highlight }: TestimonialCardProps) => (
  <div className="group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-8 rounded-3xl border border-white/10 shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 h-full flex flex-col justify-between">
    {/* Subtle Premium Border */}
    <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-700/20 via-transparent to-amber-700/20 p-[1px] -z-10">
      <div className="w-full h-full rounded-3xl bg-slate-900/90"></div>
    </div>
    
    <div className="relative z-10">
      <Quote className="w-12 h-12 text-amber-500/20 mb-4" />
      <p className="text-slate-300 mb-6 text-lg leading-relaxed">"{content}"</p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={avatar} alt={name} className="w-14 h-14 rounded-full object-cover border-2 border-amber-500/30" />
          <div>
            <h4 className="font-bold text-white">{name}</h4>
            <p className="text-slate-400 text-sm">{title}</p>
          </div>
        </div>
        <div className="flex gap-1">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
          ))}
        </div>
      </div>
    </div>
    
    {/* Highlight Badge */}
    <div className="mt-6 bg-gradient-to-r from-amber-600/20 to-amber-700/20 border border-amber-600/30 rounded-full px-4 py-2 text-center">
      <p className="text-amber-300 text-sm font-semibold">{highlight}</p>
    </div>
  </div>
);

// --- 3. KOMPONEN UTAMA HALAMAN TESTIMONI ---
// Sekarang komponen ini menjadi sangat bersih dan hanya bertugas untuk menampilkan data
const Testimoni = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-6 relative overflow-hidden">
      {/* Background Effects (sama seperti halaman premium lainnya) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* --- TOMBOL KEMBALI KE BERANDA (DITAMBAHKAN) --- */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-700 to-slate-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl hover:from-slate-600 hover:to-slate-500 transition-all mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          Kembali ke Beranda
        </Link>

        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Apa Kata Mereka?
          </h1>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            Dengarkan langsung pengalaman para klien kami yang telah merasakan manfaat dari layanan manajemen properti profesional kami.
          </p>
          <div className="mt-6 flex justify-center">
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-amber-500 mx-auto rounded-full"></div>
          </div>
        </header>

        {/* Grid Testimoni */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </section>

        {/* Call to Action Section */}
        <section className="mt-20 bg-gradient-to-r from-amber-600 to-orange-700 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Siap Menjadi Bagian dari Kesuksesan Mereka?
          </h3>
          <p className="text-lg mb-8 text-amber-100">
            Bergabunglah sekarang dan biarkan kami membantu properti Anda mencapai potensi maksimal.
          </p>
          <Link
            to="/konsultasi"
            className="inline-flex items-center px-8 py-3 bg-white text-amber-700 font-bold rounded-lg shadow-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            Konsultasi Gratis
          </Link>
        </section>
      </div>
    </div>
  );
};

export default Testimoni;