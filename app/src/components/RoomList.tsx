import { useState, useEffect, useRef } from "react";
import { Bed, User, Maximize, CheckCircle2, Clock, Construction, ArrowRight } from "lucide-react";
import { whatsappConfig } from "../config";

// interface untuk tipe data room sesuai Go Model
interface Room {
  id: string; // UUID from backend is string
  name: string;
  slug: string;
  room_type: string;
  status: string;
  price_per_month: number;
  size_sqm: number;
  occupancy_limit: number;
  facilities: string[];
}

interface ListResponse {
  success: boolean;
  data: Room[];
}

export function RoomList() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-up');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [rooms]);


  const fetchRooms = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/rooms`);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const result: ListResponse = await res.json();
      
      if (result.success) {
        setRooms(result.data);
      } else {
        throw new Error("Gagal mengambil data dari server");
      }
    } catch (err) {
      console.error(err);
      setError("Gagal mengambil data kamar. Pastikan backend sudah menyala!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available': return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case 'full': return <Clock className="w-4 h-4 text-amber-400" />;
      case 'maintenance': return <Construction className="w-4 h-4 text-rose-400" />;
      default: return null;
    }
  };

  const handleRoomClick = (roomName: string) => {
    window.open(whatsappConfig.getWhatsAppLink(whatsappConfig.getRoomMessage(roomName)), '_blank');
  };

  return (
    <section id="rooms" ref={sectionRef} className="section-padding relative overflow-hidden bg-[#141414]">
      {/* Decorative Elements */}
      <div className="absolute left-0 top-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative">
        <div className="fade-up flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="font-script text-3xl text-gold-400 block mb-2">Pilihan Kamar</span>
            <span className="text-gold-500 text-xs uppercase tracking-[0.2em] mb-4 block">
              DAFTAR KAMAR
            </span>
            <h2 className="font-serif text-h1 text-white has-bar">
              Temukan Kenyamanan Maksimal
            </h2>
            <p className="text-white/70 mt-4 max-w-2xl">
              Lokasi strategis dengan kamar yang bersih, aman, dan didukung fasilitas modern untuk menunjang aktivitas Anda.
            </p>
          </div>
          <button
            onClick={fetchRooms}
            className="btn-dark rounded-sm flex items-center gap-2 group w-fit"
            aria-label="Refresh Data"
          >
            Refresh Data
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 transition-transform duration-300 group-active:rotate-180">
              <path d="M21 2v6h-6"/><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            </svg>
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 border-4 border-gold-500/30 border-t-gold-500 rounded-full animate-spin"></div>
            <p className="text-white/60 animate-pulse">Menghubungkan ke server...</p>
          </div>
        ) : error ? (
          <div className="fade-up p-8 bg-white/5 border border-red-500/30 rounded-lg text-center">
            <p className="text-red-400 mb-4">{error}</p>
            <button 
              onClick={fetchRooms}
              className="px-4 py-2 bg-red-500/20 text-red-300 rounded-sm hover:bg-red-500/30 transition-colors"
            >
              Coba Lagi
            </button>
          </div>
        ) : rooms.length === 0 ? (
          <div className="fade-up text-center py-20 border border-dashed border-white/10 rounded-lg">
            <p className="text-white/50 text-lg">Belum ada data kamar tersedia.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {rooms.map((room, index) => (
              <div 
                key={room.id}
                onClick={() => handleRoomClick(room.name)}
                className="fade-up group relative bg-white/5 border border-white/10 rounded-lg overflow-hidden hover:border-gold-500/30 transition-all duration-500 hover:-translate-y-1 cursor-pointer"
                style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
              >
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <span className="px-3 py-1 bg-gold-500/10 text-gold-400 text-xs font-medium rounded-sm uppercase tracking-wider border border-gold-500/20">
                      {room.room_type}
                    </span>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-sm border border-white/10">
                      {getStatusIcon(room.status)}
                      <span className="text-xs text-white/70 capitalize">{room.status}</span>
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl text-white mb-2 group-hover:text-gold-400 transition-colors">
                    {room.name}
                  </h3>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-white/70 mb-8 border-y border-white/10 py-4">
                    <div className="flex items-center gap-2">
                      <Bed className="w-4 h-4 text-gold-500" />
                      <span>Single Bed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gold-500" />
                      <span>{room.occupancy_limit} Orang</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Maximize className="w-4 h-4 text-gold-500" />
                      <span>{room.size_sqm} m²</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-widest mb-1">Mulai Dari</p>
                      <p className="text-2xl font-serif text-gold-500">
                        {formatPrice(room.price_per_month)}
                        <span className="text-sm font-sans text-white/50">/bln</span>
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-gold-500 group-hover:text-white transition-colors duration-300">
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
