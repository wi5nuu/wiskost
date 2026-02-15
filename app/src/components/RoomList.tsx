import { useState } from "react";

// interface untuk tipe data room
interface Room {
  id: number;
  name: string;
  type: string;
  status: string;
}

export function RoomList() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRooms = async () => {
    setLoading(true);
    setError("");
    try {
      // gunakan import.meta.env untuk Vite
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/rooms`);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data: Room[] = await res.json();
      setRooms(data);
    } catch (err) {
      console.error(err);
      setError("Gagal mengambil data kamar. Cek backend!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 text-white">
      <h2 className="text-2xl font-bold mb-4">Daftar Kamar WISKOST</h2>
      <button
        onClick={fetchRooms}
        className="px-4 py-2 bg-indigo-600 rounded hover:bg-indigo-700 mb-4"
      >
        Ambil Data Kamar
      </button>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {rooms.length > 0 && (
        <ul className="space-y-2">
          {rooms.map((room) => (
            <li key={room.id} className="p-4 bg-gray-800 rounded">
              <p><strong>{room.name}</strong></p>
              <p>Tipe: {room.type} | Status: {room.status}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
