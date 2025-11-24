import { Home, Mail, Phone, MapPin } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Footer() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `block transition-colors ${isActive ? 'text-amber-400 font-semibold' : 'text-slate-400 hover:text-amber-400'}`;

  return (
    <footer className="bg-slate-900 text-white py-16 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Home className="w-8 h-8 text-amber-400" />
              <span className="text-xl font-bold">Guest House Pro</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Menghidupkan properti Anda dengan manajemen profesional dan hasil yang terukur.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Layanan</h4>
            <ul className="space-y-2">
              <li><NavLink to="/layanan/manajemen-tamu" className={linkClass}>Manajemen Tamu</NavLink></li>
              <li><NavLink to="/layanan/housekeeping" className={linkClass}>Housekeeping</NavLink></li>
              <li><NavLink to="/layanan/optimasi-ota" className={linkClass}>Optimasi OTA</NavLink></li>
              <li><NavLink to="/layanan/maintenance" className={linkClass}>Maintenance</NavLink></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Perusahaan</h4>
            <ul className="space-y-2">
              <li><NavLink to="/perusahaan/tentang-kami" className={linkClass}>Tentang Kami</NavLink></li>
              <li><NavLink to="/perusahaan/studi-kasus" className={linkClass}>Studi Kasus</NavLink></li>
              <li><NavLink to="/perusahaan/testimoni" className={linkClass}>Testimoni</NavLink></li>
              <li><NavLink to="/perusahaan/blog" className={linkClass}>Blog</NavLink></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Kontak</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-amber-400" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-amber-400" />
                <span>info@guesthousepro.id</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>2024 Guest House Pro. Menghidupkan properti, menghadirkan profit.</p>
        </div>
      </div>
    </footer>
  );
}