import { Star } from 'lucide-react';

export default function Testimonial() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-amber-50 via-white to-slate-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-16 border border-slate-200">
          <div className="flex justify-center mb-6">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 fill-amber-400 text-amber-400" />
              ))}
            </div>
          </div>

          <blockquote className="text-2xl md:text-3xl text-slate-800 text-center leading-relaxed mb-8 font-medium">
            "Guest house saya awalnya seperti rumah kosong: sepi, berdebu, dan mulai rusak. Setelah 3 bulan dikelola tim ini, tiba-tiba penuh setiap akhir pekan. Rating naik ke 4.8 dan properti terasa hidup kembali."
          </blockquote>

          <div className="text-center">
            <div className="inline-block">
              <p className="text-xl font-bold text-slate-900 mb-1">Tuan Steven</p>
              <p className="text-slate-600">Pemilik Guest House Premium</p>
              <div className="mt-4 inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                Okupansi: 35% → 92% dalam 3 bulan
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
