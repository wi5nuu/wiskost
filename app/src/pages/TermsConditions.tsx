import { useEffect } from 'react';
import { Navigation } from '../sections/Navigation';
import { Footer } from '../sections/Footer';
import { ScrollToTop } from '../components/ScrollToTop';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function TermsConditions() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navigation />
      
      <main className="container-custom py-32 lg:py-40">
        <div className="max-w-4xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-gold-500 hover:text-gold-400 transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Kembali ke Beranda
          </Link>
          
          <h1 className="font-serif text-h1 mb-8 has-bar">Syarat & Ketentuan</h1>
          
          <div className="prose prose-invert prose-gold max-w-none space-y-6 text-white/80">
            <p>
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            
            <section>
              <h2 className="text-2xl font-serif text-white mb-4">1. Ketentuan Umum</h2>
              <p>
                Dengan mengakses dan menggunakan situs WISKOST, Anda setuju untuk terikat oleh syarat dan ketentuan ini. Jika Anda tidak setuju dengan bagian apa pun dari ketentuan ini, Anda tidak diperkenankan menggunakan layanan kami.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">2. Reservasi dan Pembayaran</h2>
              <p>
                Semua reservasi dianggap sah setelah dikonfirmasi oleh pengelola WISKOST. Pembayaran sewa dilakukan sesuai dengan kesepakatan yang dibicarakan secara langsung atau melalui saluran komunikasi resmi kami.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">3. Tata Tertib Kos</h2>
              <p>
                Setiap penghuni wajib mematuhi tata tertib yang berlaku di WISKOST, termasuk menjaga ketenangan, kebersihan, dan keamanan lingkungan kos demi kenyamanan bersama.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">4. Kerusakan Fasilitas</h2>
              <p>
                Segala kerusakan pada fasilitas kos yang disebabkan oleh kelalaian penghuni akan menjadi tanggung jawab penghuni yang bersangkutan sesuai dengan kebijakan yang berlaku.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">5. Perubahan Ketentuan</h2>
              <p>
                Kami berhak untuk mengubah syarat dan ketentuan ini sewaktu-waktu tanpa pemberitahuan sebelumnya. Perubahan akan berlaku segera setelah dipublikasikan di situs ini.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
      <ScrollToTop />
    </div>
  );
}
