import { useEffect } from 'react';
import { Navigation } from '../sections/Navigation';
import { Footer } from '../sections/Footer';
import { ScrollToTop } from '../components/ScrollToTop';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function PrivacyPolicy() {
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
          
          <h1 className="font-serif text-h1 mb-8 has-bar">Kebijakan Privasi</h1>
          
          <div className="prose prose-invert prose-gold max-w-none space-y-6 text-white/80">
            <p>
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            
            <section>
              <h2 className="text-2xl font-serif text-white mb-4">1. Informasi yang Kami Kumpulkan</h2>
              <p>
                Kami mengumpulkan informasi yang Anda berikan langsung kepada kami saat Anda melakukan pemesanan kamar atau menghubungi kami melalui formulir kontak atau WhatsApp. Informasi ini mencakup nama, alamat email, nomor telepon, dan preferensi kamar Anda.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">2. Penggunaan Informasi</h2>
              <p>
                Informasi yang kami kumpulkan digunakan untuk:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Memproses reservasi atau pertanyaan Anda.</li>
                <li>Menghubungi Anda terkait ketersediaan kamar.</li>
                <li>Meningkatkan layanan dan fasilitas kos kami.</li>
                <li>Mengirimkan informasi penting terkait masa sewa Anda.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">3. Keamanan Data</h2>
              <p>
                Kami berkomitmen untuk memastikan bahwa informasi Anda aman. Kami telah menerapkan prosedur fisik, elektronik, dan manajerial yang sesuai untuk menjaga dan mengamankan informasi yang kami kumpulkan secara daring.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">4. Cookies</h2>
              <p>
                Situs kami mungkin menggunakan cookies untuk meningkatkan pengalaman pengguna. Cookies adalah file kecil yang ditempatkan pada hard drive komputer Anda dengan izin Anda.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">5. Kontak Kami</h2>
              <p>
                Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini, silakan hubungi kami melalui nomor WhatsApp yang tertera di situs ini.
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
