-- WISKOST Database Schema
-- PostgreSQL Database for Boarding House Management System

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (for admin authentication)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'admin' CHECK (role IN ('admin', 'superadmin')),
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Rooms table
CREATE TABLE rooms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    room_type VARCHAR(50) NOT NULL CHECK (room_type IN ('standard', 'executive', 'large')),
    price_per_month DECIMAL(10, 2) NOT NULL,
    size_sqm INTEGER,
    occupancy_limit INTEGER DEFAULT 1,
    status VARCHAR(20) DEFAULT 'available' CHECK (status IN ('available', 'full', 'maintenance')),
    facilities TEXT[], -- Array of facility names
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Room images table
CREATE TABLE room_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    room_id UUID NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
    image_url VARCHAR(500) NOT NULL,
    caption VARCHAR(200),
    is_primary BOOLEAN DEFAULT false,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Facilities table (master data)
CREATE TABLE facilities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(50),
    description TEXT,
    category VARCHAR(50),
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Testimonials table
CREATE TABLE testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    role VARCHAR(100),
    text TEXT NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    avatar_url VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- FAQs table
CREATE TABLE faqs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    category VARCHAR(50),
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Gallery images table
CREATE TABLE gallery_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    image_url VARCHAR(500) NOT NULL,
    caption VARCHAR(200),
    category VARCHAR(50),
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Settings table (for site configuration)
CREATE TABLE settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(100) UNIQUE NOT NULL,
    value TEXT,
    description TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_rooms_type ON rooms(room_type);
CREATE INDEX idx_rooms_status ON rooms(status);
CREATE INDEX idx_rooms_active ON rooms(is_active);
CREATE INDEX idx_room_images_room_id ON room_images(room_id);
CREATE INDEX idx_testimonials_active ON testimonials(is_active);
CREATE INDEX idx_faqs_active ON faqs(is_active);
CREATE INDEX idx_gallery_active ON gallery_images(is_active);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_rooms_updated_at BEFORE UPDATE ON rooms
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_testimonials_updated_at BEFORE UPDATE ON testimonials
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_faqs_updated_at BEFORE UPDATE ON faqs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert default admin user (password: admin123 - change in production)
-- Password hash is for 'admin123' using bcrypt
INSERT INTO users (username, email, password_hash, full_name, role) VALUES (
    'admin',
    'admin@wiskost.com',
    '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
    'Administrator',
    'superadmin'
);

-- Insert default facilities
INSERT INTO facilities (name, icon, description, category, sort_order) VALUES
('WiFi High Speed', 'Wifi', 'Internet berkecepatan tinggi untuk streaming dan kerja', 'connectivity', 1),
('Dapur Bersama', 'UtensilsCrossed', 'Dapur lengkap dengan kompor, kulkas, dan peralatan masak', 'facility', 2),
('Area Laundry', 'WashingMachine', 'Mesin cuci dan area jemuran yang luas', 'facility', 3),
('Parkir Motor & Mobil', 'Car', 'Area parkir yang luas dan aman', 'facility', 4),
('Kamar Mandi Luar', 'Bath', 'Kamar mandi bersama dengan air panas', 'bathroom', 5),
('Air Panas', 'Flame', 'Shower air panas di setiap kamar mandi', 'bathroom', 6),
('AC', 'Wind', 'Pendingin ruangan di setiap kamar', 'room', 7),
('Lemari', 'Box', 'Lemari pakaian yang luas', 'room', 8),
('Kasur & Springbed', 'Bed', 'Kasur berkualitas untuk tidur nyenyak', 'room', 9),
('Meja & Kursi', 'Table', 'Meja kerja dan kursi di setiap kamar', 'room', 10),
('Keamanan 24 Jam', 'Shield', 'Penjagaan dan CCTV 24 jam', 'security', 11),
('Akses Kartu', 'KeyRound', 'Sistem akses kartu untuk keamanan', 'security', 12);

-- Insert default FAQs
INSERT INTO faqs (question, answer, category, sort_order) VALUES
('Apakah kamar masih tersedia?', 'Ketersediaan kamar dapat berubah setiap saat. Silakan hubungi kami via WhatsApp untuk informasi ketersediaan kamar terkini.', 'general', 1),
('Berapa biaya deposit?', 'Biaya deposit sebesar 1 bulan sewa. Deposit akan dikembalikan saat checkout dengan syarat tidak ada kerusakan dan tagihan sudah lunas.', 'payment', 2),
('Apakah boleh bawa tamu?', 'Tamu diperbolehkan mengunjungi dengan waktu kunjungan maksimal sampai jam 21:00. Tamu tidak diperbolehkan menginap.', 'rules', 3),
('Bagaimana sistem pembayarannya?', 'Pembayaran dilakukan setiap awal bulan untuk sewa bulanan. Bisa transfer bank atau tunai ke admin.', 'payment', 4),
('Apakah termasuk listrik dan air?', 'Biaya listrik dan air sudah termasuk dalam harga sewa bulanan.', 'payment', 5),
('Berapa lama minimal sewa?', 'Minimal sewa adalah 1 bulan. Untuk sewa jangka panjang (6 bulan atau 1 tahun) ada diskon khusus.', 'general', 6),
('Apakah boleh membawa hewan peliharaan?', 'Mohon maaf, hewan peliharaan tidak diperbolehkan untuk kenyamanan semua penghuni.', 'rules', 7),
('Bagaimana cara survey kamar?', 'Anda bisa survey kamar dengan menghubungi kami via WhatsApp terlebih dahulu untuk janjian waktu.', 'general', 8);

-- Insert default settings
INSERT INTO settings (key, value, description) VALUES
('site_name', 'WISKOST', 'Nama website'),
('site_tagline', 'Kos Nyaman di Kawasan Industri Cikarang', 'Tagline website'),
('whatsapp_number', '6281394882490', 'Nomor WhatsApp untuk kontak'),
('whatsapp_message', 'Halo kak, saya tertarik dengan kamar di WISKOST. Apakah masih tersedia?', 'Pesan default WhatsApp'),
('address', 'Jl. Industri Raya No. 123, Cikarang, Bekasi', 'Alamat kos'),
('email', 'info@wiskost.com', 'Email kontak'),
('google_maps_embed', '', 'Embed URL Google Maps'),
('meta_description', 'WISKOST - Kos nyaman dan strategis di kawasan industri Cikarang. Fasilitas lengkap dengan harga terjangkau.', 'Meta description untuk SEO'),
('meta_keywords', 'kos cikarang, kos murah, kos dekat pabrik, kos industri, kos nyaman', 'Meta keywords untuk SEO');
