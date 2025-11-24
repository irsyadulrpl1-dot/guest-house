import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Hero from './components/Hero';
import Problem from './components/Problem';
import Value from './components/Value';
import Services from './components/Services';
import Benefits from './components/Benefits';
import CaseStudy from './components/CaseStudy';
import Testimonial from './components/Testimonial';
import Packages from './components/Packages';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

import Consultation from "./pages/Consultation";
import Success from "./pages/Success";
import LearnMore from "./pages/LearnMore";
import BenefitsDetail from "./pages/BenefitsDetail";
import Payment from "./pages/payment";
import ReviveProperty from "./pages/revive-property";
import ScheduleSurvey from "./pages/schedule-survey";
import ManajemenTamu from "./pages/layanan/ManajemenTamu"; 
import Housekeeping from "./pages/layanan/Housekeeping"; 
import OptimasiOTA from "./pages/layanan/optimasi-ota"; 
import Maintenance from "./pages/layanan/maintenance"; 
import TentangKami from "./pages/perusahaan/tentang-kami";
import StudiKasus from "./pages/perusahaan/studi-kasus";
import Testimoni from "./pages/perusahaan/Testimoni";
import Karir from "./pages/perusahaan/Karir";
import Blog from "./pages/perusahaan/blog";




function App() {
  return (
    <Router>
      <Routes>

        {/* Halaman Utama */}
        <Route
          path="/"
          element={
            <div className="min-h-screen bg-white">
              <Hero />
              <Problem />
              <Value />
              <Services />
              <Benefits />
              <CaseStudy />
              <Testimonial />
              <Packages />
              <FinalCTA />
              <Footer />
            </div>
          }
        />

        {/* Halaman Konsultasi */}
        <Route path="/konsultasi" element={<Consultation />} />

        {/* Halaman Success */}
        <Route path="/success" element={<Success />} />

        {/* Halaman Pelajari Lebih Lanjut */}
        <Route path="/learn-more" element={<LearnMore />} />  {/* ⬅ WAJIB ADA */}

        {/* Halaman benefits */}
        <Route path="/benefits-detail" element={<BenefitsDetail />} />  {/* ⬅ WAJIB ADA */}

         {/* Halaman paymenn */}
         <Route path="/payment/:id" element={<Payment/>} />  {/* ⬅ WAJIB ADA */}
         {/* Halaman revive property */}
         <Route path="/revive-property" element={<ReviveProperty/>} />  {/* ⬅ WAJIB ADA */}

         {/* Halaman schedule survey */}
         <Route path="/schedule-survey" element={<ScheduleSurvey/>} />  {/* ⬅ WAJIB ADA */}

         {/* Halaman Manajemen Tamu */}
         <Route path="/layanan/manajemen-tamu" element={<ManajemenTamu />} /> {/* <-- TAMBAHKAN: Rute baru */}

          {/* Halaman Housekeeping */}
          <Route path="/layanan/housekeeping" element={<Housekeeping />} /> {/* <-- TAMBAHKAN: Rute baru */}

          {/* Halaman Optimasi OTA */}
          <Route path="/layanan/optimasi-ota" element={<OptimasiOTA />} /> {/* <-- TAMBAHKAN: Rute baru */}

          {/* Halaman Maintenance */}
          <Route path="/layanan/maintenance" element={<Maintenance />} /> {/* <-- TAMBAHKAN: Rute baru */}

          {/* Halaman Tentang Kami */}
          <Route path="/perusahaan/tentang-kami" element={<TentangKami />} /> {/* <-- TAMBAHKAN: Rute baru */}

          {/* Halaman Studi Kasus */}
          <Route path="/perusahaan/studi-kasus" element={<StudiKasus />} /> {/* <-- TAMBAHKAN: Rute baru */}

          {/* Halaman Studi Kasus */}
          <Route path="/perusahaan/Testimoni" element={<Testimoni />} /> {/* <-- TAMBAHKAN: Rute baru */}
          
          {/* Halaman Karir */}
          <Route path="/perusahaan/karir" element={<Karir />} /> {/* <-- TAMBAHKAN: Rute baru */}

          {/* Halaman Blog */}
          <Route path="/perusahaan/blog" element={<Blog />} /> {/* <-- TAMBAHKAN: Rute baru */}



      </Routes>
    </Router>
  );
}

export default App;
