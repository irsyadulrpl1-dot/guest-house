import { useEffect } from "react";
import { CheckCircle } from "lucide-react";

export default function Success() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = "/";
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-10 max-w-md w-full text-center animate-fade-in">
        
        <CheckCircle className="w-20 h-20 text-green-500 mx-auto animate-scale-bounce" />

        <h1 className="text-3xl font-bold mt-6 text-gray-800">
          Konsultasi Terkirim!
        </h1>

        <p className="text-gray-600 mt-3">
          Terima kasih! Pesan kamu sudah dikirim ke WhatsApp kami.  
          Kamu akan diarahkan kembali ke halaman utama dalam <b>5 detik</b>.
        </p>

        <a
          href="/"
          className="inline-block mt-6 px-6 py-3 bg-green-600 text-white font-medium rounded-xl shadow hover:bg-green-700 transition"
        >
          Kembali ke Home Sekarang
        </a>
      </div>

      <style>
        {`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes scale-bounce {
            0% { transform: scale(0); }
            60% { transform: scale(1.15); }
            100% { transform: scale(1); }
          }

          .animate-fade-in {
            animation: fade-in 0.6s ease-out;
          }

          .animate-scale-bounce {
            animation: scale-bounce 0.6s ease-out;
          }
        `}
      </style>
    </div>
  );
}
