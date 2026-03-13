import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, authHeaders } from '../../contexts/AuthContext';
import {
  LayoutDashboard, BedDouble,
  LogOut, Plus, Pencil, Trash2, RefreshCw,
  CheckCircle2, Clock, Construction, X, Save, AlertCircle
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || '';

interface Room {
  id: string;
  name: string;
  slug: string;
  room_type: string;
  status: string;
  price_per_month: number;
  size_sqm: number;
  occupancy_limit: number;
  facilities: string[];
}

type ActiveTab = 'overview' | 'rooms';

const statusOptions = ['available', 'full', 'maintenance'];
const roomTypes = ['Standard', 'Executive', 'Large', 'VIP'];

function StatusBadge({ status }: { status: string }) {
  const config = {
    available: { icon: <CheckCircle2 className="w-3 h-3" />, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
    full: { icon: <Clock className="w-3 h-3" />, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
    maintenance: { icon: <Construction className="w-3 h-3" />, color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' },
  }[status] ?? { icon: null, color: 'text-white/50 bg-white/5 border-white/10' };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm border text-xs font-medium capitalize ${config.color}`}>
      {config.icon}
      {status}
    </span>
  );
}

export function AdminDashboard() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loadingRooms, setLoadingRooms] = useState(false);
  const [error, setError] = useState('');
  const [showRoomForm, setShowRoomForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  // Room form state
  const [form, setForm] = useState({
    name: '',
    room_type: 'Standard',
    status: 'available',
    price_per_month: '',
    size_sqm: '',
    occupancy_limit: '1',
    facilities: '',
  });

  const fetchRooms = async () => {
    if (!token) return;
    setLoadingRooms(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}/api/rooms`, { headers: authHeaders(token) });
      const data = await res.json();
      if (data.success) setRooms(data.data || []);
      else throw new Error(data.error || 'Gagal memuat kamar');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal memuat data');
    } finally {
      setLoadingRooms(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'rooms' || activeTab === 'overview') {
      fetchRooms();
    }
  }, [activeTab]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  const openCreateForm = () => {
    setEditingRoom(null);
    setForm({ name: '', room_type: 'Standard', status: 'available', price_per_month: '', size_sqm: '', occupancy_limit: '1', facilities: '' });
    setFormError('');
    setShowRoomForm(true);
  };

  const openEditForm = (room: Room) => {
    setEditingRoom(room);
    setForm({
      name: room.name,
      room_type: room.room_type,
      status: room.status,
      price_per_month: String(room.price_per_month),
      size_sqm: String(room.size_sqm),
      occupancy_limit: String(room.occupancy_limit),
      facilities: (room.facilities || []).join(', '),
    });
    setFormError('');
    setShowRoomForm(true);
  };

  const handleSaveRoom = async () => {
    setFormError('');
    if (!form.name.trim()) { setFormError('Nama kamar wajib diisi'); return; }
    if (!form.price_per_month || Number(form.price_per_month) <= 0) { setFormError('Harga harus lebih dari 0'); return; }

    setSaving(true);
    const payload = {
      name: form.name.trim(),
      room_type: form.room_type,
      status: form.status,
      price_per_month: Number(form.price_per_month),
      size_sqm: Number(form.size_sqm) || 0,
      occupancy_limit: Number(form.occupancy_limit) || 1,
      facilities: form.facilities.split(',').map(f => f.trim()).filter(Boolean),
    };

    try {
      const url = editingRoom ? `${API_URL}/api/rooms/${editingRoom.id}` : `${API_URL}/api/rooms`;
      const method = editingRoom ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: authHeaders(token!), body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan');
      setShowRoomForm(false);
      fetchRooms();
    } catch (e) {
      setFormError(e instanceof Error ? e.message : 'Gagal menyimpan kamar');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteRoom = async (id: string) => {
    if (!confirm('Yakin ingin menghapus kamar ini?')) return;
    setDeletingId(id);
    try {
      await fetch(`${API_URL}/api/rooms/${id}`, { method: 'DELETE', headers: authHeaders(token!) });
      fetchRooms();
    } finally {
      setDeletingId(null);
    }
  };

  const availableCount = rooms.filter(r => r.status === 'available').length;
  const fullCount = rooms.filter(r => r.status === 'full').length;

  const navLinks: { tab: ActiveTab; icon: React.ReactNode; label: string }[] = [
    { tab: 'overview', icon: <LayoutDashboard className="w-4 h-4" />, label: 'Overview' },
    { tab: 'rooms', icon: <BedDouble className="w-4 h-4" />, label: 'Kamar' },
  ];

  return (
    <div className="min-h-screen bg-[#141414] flex">
      {/* Sidebar */}
      <aside className="w-56 border-r border-white/10 flex flex-col flex-shrink-0">
        {/* Brand */}
        <div className="p-6 border-b border-white/10">
          <span className="font-script text-2xl text-gold-400 block">Admin</span>
          <span className="font-serif text-lg text-white">WISKOST</span>
          <p className="text-white/40 text-xs mt-1">@{user?.username} · {user?.role}</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {navLinks.map(({ tab, icon, label }) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                activeTab === tab
                  ? 'bg-gold-500/15 text-gold-400 border border-gold-500/20'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {icon}
              {label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/60 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">

          {/* ─── OVERVIEW ─── */}
          {activeTab === 'overview' && (
            <div>
              <h1 className="font-serif text-3xl text-white mb-2">Selamat datang, {user?.username}!</h1>
              <p className="text-white/50 mb-10">Ringkasan kondisi WISKOST saat ini.</p>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {[
                  { label: 'Total Kamar', value: rooms.length, color: 'text-white' },
                  { label: 'Tersedia', value: availableCount, color: 'text-emerald-400' },
                  { label: 'Penuh', value: fullCount, color: 'text-amber-400' },
                  { label: 'Maintenance', value: rooms.filter(r => r.status === 'maintenance').length, color: 'text-rose-400' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/5 border border-white/10 rounded-lg p-5">
                    <p className="text-white/50 text-xs uppercase tracking-wider mb-2">{stat.label}</p>
                    <p className={`font-serif text-4xl ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Quick room table */}
              <div className="bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                <div className="p-5 border-b border-white/10 flex items-center justify-between">
                  <h2 className="font-serif text-lg text-white">Daftar Kamar</h2>
                  <button onClick={() => setActiveTab('rooms')} className="text-gold-400 text-sm hover:text-gold-300 transition-colors">
                    Kelola Kamar →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-white/50">
                        <th className="text-left px-5 py-3 font-medium">Nama</th>
                        <th className="text-left px-5 py-3 font-medium">Tipe</th>
                        <th className="text-left px-5 py-3 font-medium">Status</th>
                        <th className="text-right px-5 py-3 font-medium">Harga/Bln</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rooms.slice(0, 5).map((room) => (
                        <tr key={room.id} className="border-b border-white/5 hover:bg-white/5">
                          <td className="px-5 py-3 text-white">{room.name}</td>
                          <td className="px-5 py-3 text-white/60">{room.room_type}</td>
                          <td className="px-5 py-3"><StatusBadge status={room.status} /></td>
                          <td className="px-5 py-3 text-right text-gold-400">
                            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(room.price_per_month)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ─── ROOMS MANAGEMENT ─── */}
          {activeTab === 'rooms' && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="font-serif text-3xl text-white mb-1">Manajemen Kamar</h1>
                  <p className="text-white/50 text-sm">Tambah, edit, atau hapus data kamar.</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={fetchRooms} disabled={loadingRooms} className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors text-sm">
                    <RefreshCw className={`w-4 h-4 ${loadingRooms ? 'animate-spin' : ''}`} />
                    Refresh
                  </button>
                  <button onClick={openCreateForm} className="flex items-center gap-2 px-4 py-2 bg-gold-500 hover:bg-gold-600 text-white rounded-lg transition-colors text-sm">
                    <Plus className="w-4 h-4" />
                    Tambah Kamar
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg mb-6">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              <div className="bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                {loadingRooms ? (
                  <div className="flex items-center justify-center py-16">
                    <div className="w-8 h-8 border-4 border-gold-500/30 border-t-gold-500 rounded-full animate-spin" />
                  </div>
                ) : rooms.length === 0 ? (
                  <div className="text-center py-16 text-white/40">
                    <BedDouble className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p>Belum ada kamar. Klik "Tambah Kamar" untuk mulai.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/10 text-white/50">
                          <th className="text-left px-5 py-3 font-medium">Nama</th>
                          <th className="text-left px-5 py-3 font-medium">Tipe</th>
                          <th className="text-left px-5 py-3 font-medium">Status</th>
                          <th className="text-left px-5 py-3 font-medium">Ukuran</th>
                          <th className="text-right px-5 py-3 font-medium">Harga/Bln</th>
                          <th className="text-center px-5 py-3 font-medium">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rooms.map((room) => (
                          <tr key={room.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                            <td className="px-5 py-4 text-white font-medium">{room.name}</td>
                            <td className="px-5 py-4 text-white/60">{room.room_type}</td>
                            <td className="px-5 py-4"><StatusBadge status={room.status} /></td>
                            <td className="px-5 py-4 text-white/60">{room.size_sqm} m²</td>
                            <td className="px-5 py-4 text-right text-gold-400 font-medium">
                              {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(room.price_per_month)}
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex items-center justify-center gap-2">
                                <button onClick={() => openEditForm(room)} className="p-2 text-white/50 hover:text-gold-400 hover:bg-gold-500/10 rounded-lg transition-colors" aria-label="Edit">
                                  <Pencil className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteRoom(room.id)}
                                  disabled={deletingId === room.id}
                                  className="p-2 text-white/50 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors disabled:opacity-40"
                                  aria-label="Hapus"
                                >
                                  {deletingId === room.id ? <div className="w-4 h-4 border-2 border-rose-500/30 border-t-rose-500 rounded-full animate-spin" /> : <Trash2 className="w-4 h-4" />}
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ─── ROOM MODAL FORM ─── */}
      {showRoomForm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#1c1c1c] border border-white/10 rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="font-serif text-xl text-white">{editingRoom ? 'Edit Kamar' : 'Tambah Kamar Baru'}</h2>
              <button onClick={() => setShowRoomForm(false)} className="text-white/40 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {formError && (
                <div className="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <p className="text-red-400 text-sm">{formError}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-white/60 text-xs mb-1.5">Nama Kamar *</label>
                  <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-gold-500 transition-colors" placeholder="Contoh: Kamar 101" maxLength={100} />
                </div>
                <div>
                  <label className="block text-white/60 text-xs mb-1.5">Tipe Kamar</label>
                  <select value={form.room_type} onChange={e => setForm(f => ({ ...f, room_type: e.target.value }))} className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-gold-500 transition-colors">
                    {roomTypes.map(t => <option key={t} value={t} className="bg-[#1c1c1c]">{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-white/60 text-xs mb-1.5">Status</label>
                  <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-gold-500 transition-colors">
                    {statusOptions.map(s => <option key={s} value={s} className="bg-[#1c1c1c] capitalize">{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-white/60 text-xs mb-1.5">Harga/Bulan (Rp) *</label>
                  <input type="number" value={form.price_per_month} onChange={e => setForm(f => ({ ...f, price_per_month: e.target.value }))} className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-gold-500 transition-colors" placeholder="850000" min="0" />
                </div>
                <div>
                  <label className="block text-white/60 text-xs mb-1.5">Ukuran (m²)</label>
                  <input type="number" value={form.size_sqm} onChange={e => setForm(f => ({ ...f, size_sqm: e.target.value }))} className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-gold-500 transition-colors" placeholder="12" min="0" />
                </div>
                <div className="col-span-2">
                  <label className="block text-white/60 text-xs mb-1.5">Fasilitas (pisahkan dengan koma)</label>
                  <input value={form.facilities} onChange={e => setForm(f => ({ ...f, facilities: e.target.value }))} className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-gold-500 transition-colors" placeholder="AC, WiFi, Kamar Mandi Dalam" />
                </div>
              </div>
            </div>

            <div className="flex gap-3 p-6 border-t border-white/10">
              <button onClick={() => setShowRoomForm(false)} className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors text-sm">
                Batal
              </button>
              <button onClick={handleSaveRoom} disabled={saving} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gold-500 hover:bg-gold-600 disabled:opacity-50 text-white rounded-lg transition-colors text-sm">
                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
                {saving ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
