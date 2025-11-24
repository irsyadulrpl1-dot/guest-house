import { Link } from "react-router-dom";
import { Briefcase, MapPin, Clock, Users, TrendingUp, ArrowLeft, Heart, Target } from 'lucide-react'; // <-- ZAP DIHAPUS

// --- 1. PISAHKAN DATA LOWONGAN KERJA ---
interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
}

const jobsData: Job[] = [
  {
    id: 1,
    title: "Housekeeping Staff",
    department: "Operasional",
    location: "Bali",
    type: "Full-time",
    description: "Bertanggung jawab atas kebersihan dan kenyamanan properti tamu. Memastikan standar kebersihan tertinggi selalu terjaga.",
  },
  {
    id: 2,
    title: "Digital Marketing Specialist",
    department: "Marketing",
    location: "Remote",
    type: "Full-time",
    description: "Mengembangkan dan melaksanakan strategi digital marketing untuk meningkatkan brand awareness dan okupansi properti.",
  },
  {
    id: 3,
    title: "Property Manager",
    department: "Manajemen",
    location: "Jakarta",
    type: "Full-time",
    description: "Mengelola operasional harian properti, koordinasi dengan tim, dan memastikan kepuasan tamu.",
  },
  {
    id: 4,
    title: "Customer Service Officer",
    department: "Support",
    location: "Yogyakarta",
    type: "Part-time",
    description: "Menangani pertanyaan dan keluhan tamu melalui berbagai channel dengan respon yang cepat dan solutif.",
  },
];

// --- 2. KOMPONEN KARTU LOWONGAN KERJA ---
const JobCard = ({ job }: { job: Job }) => (
  <div className="group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-6 rounded-3xl border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300 h-full flex flex-col justify-between">
    {/* Subtle Premium Border */}
    <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-700/20 via-transparent to-amber-700/20 p-[1px] -z-10">
      <div className="w-full h-full rounded-3xl bg-slate-900/90"></div>
    </div>

    <div className="relative z-10">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">{job.title}</h3>
        <Briefcase className="w-6 h-6 text-slate-500 group-hover:text-amber-400 transition-colors flex-shrink-0" />
      </div>
      
      <div className="space-y-2 mb-4 text-sm text-slate-400">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4" />
          <span>{job.department}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <span>{job.type}</span>
        </div>
      </div>
      
      <p className="text-slate-300 text-sm leading-relaxed">{job.description}</p>
    </div>

    <Link
      to={`/konsultasi?job=${job.title}`}
      className="mt-6 block w-full text-center bg-amber-600/20 border border-amber-600/30 hover:bg-amber-600/30 text-amber-300 font-semibold py-2 px-4 rounded-lg transition-all duration-300"
    >
      Lamar Sekarang
    </Link>
  </div>
);

// --- 3. KOMPONEN UTAMA HALAMAN KARIR ---
const Karir = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Tombol Kembali */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-700 to-slate-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl hover:from-slate-600 hover:to-slate-500 transition-all mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          Kembali ke Beranda
        </Link>

        {/* Hero Section */}
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Bergabunglah dengan <span className="text-amber-400">Tim Kami</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            Kami percaya bahwa tim yang hebat adalah fondasi dari layanan yang luar biasa. Temukan kesempatan untuk berkembang dan berkontribusi bersama kami.
          </p>
          <div className="mt-6 flex justify-center">
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-amber-500 mx-auto rounded-full"></div>
          </div>
        </header>

        {/* Why Join Us Section */}
        <section className="mb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Mengapa Memilih Kami?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Pertumbuhan Cepat</h3>
              <p className="text-slate-400">Kami adalah perusahaan yang berkembang pesat, menawarkan banyak peluang untuk pengembangan karir.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lingkungan Positif</h3>
              <p className="text-slate-400">Budaya kerja yang suportif, kolaboratif, dan menghargai setiap kontribusi individu.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Tujuan Jelas</h3>
              <p className="text-slate-400">Bergabunglah dalam misi kami untuk menyediakan pengalaman menginap terbaik di Indonesia.</p>
            </div>
          </div>
        </section>

        {/* Open Positions Section */}
        <section className="mb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Lowongan Tersedia</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {jobsData.length > 0 ? (
              jobsData.map((job) => <JobCard key={job.id} job={job} />)
            ) : (
              <div className="col-span-2 text-center py-16">
                <p className="text-xl text-slate-400">Belum ada lowongan yang tersedia saat ini.</p>
                <p className="text-slate-500 mt-2">Silakan cek kembali di lain hari.</p>
              </div>
            )}
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="bg-gradient-to-r from-amber-600 to-orange-700 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Tidak Ada Lowongan yang Cocok?
          </h3>
          <p className="text-lg mb-8 text-amber-100">
            Kami selalu terbuka untuk bertalenta. Kirim CV Anda dan kami akan menyimpannya untuk kesempatan di masa depan.
          </p>
          <Link
            to="/konsultasi"
            className="inline-flex items-center px-8 py-3 bg-white text-amber-700 font-bold rounded-lg shadow-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            Kirim CV Spontan
          </Link>
        </section>
      </div>
    </div>
  );
};

export default Karir;