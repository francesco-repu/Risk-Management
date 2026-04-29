-- ============================================
-- SCHEMA DATABASE UNTUK RISK MANAGEMENT SYSTEM
-- RS Advent Manado
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. TABLE: assets
-- ============================================
CREATE TABLE IF NOT EXISTS assets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nama TEXT NOT NULL,
  kategori TEXT NOT NULL,
  jenis TEXT NOT NULL CHECK (jenis IN ('Tangible', 'Intangible')),
  nilai NUMERIC NOT NULL CHECK (nilai > 0),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk performance
CREATE INDEX idx_assets_jenis ON assets(jenis);
CREATE INDEX idx_assets_kategori ON assets(kategori);

-- ============================================
-- 2. TABLE: vulnerabilities
-- ============================================
CREATE TABLE IF NOT EXISTS vulnerabilities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nama TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 3. TABLE: vulnerability_assets (relasi many-to-many)
-- ============================================
CREATE TABLE IF NOT EXISTS vulnerability_assets (
  vulnerability_id UUID NOT NULL REFERENCES vulnerabilities(id) ON DELETE CASCADE,
  asset_id UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
  PRIMARY KEY (vulnerability_id, asset_id)
);

-- Index untuk performance
CREATE INDEX idx_vuln_assets_vuln ON vulnerability_assets(vulnerability_id);
CREATE INDEX idx_vuln_assets_asset ON vulnerability_assets(asset_id);

-- ============================================
-- 4. TABLE: threats
-- ============================================
CREATE TABLE IF NOT EXISTS threats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nama TEXT NOT NULL,
  deskripsi TEXT,
  kategori TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 5. TABLE: controls
-- ============================================
CREATE TABLE IF NOT EXISTS controls (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nama TEXT NOT NULL,
  deskripsi TEXT,
  jenis TEXT NOT NULL CHECK (jenis IN ('Preventive', 'Detective', 'Corrective')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index untuk performance
CREATE INDEX idx_controls_jenis ON controls(jenis);

-- ============================================
-- 6. TABLE: matrix1_data (Asset × Vulnerability)
-- ============================================
CREATE TABLE IF NOT EXISTS matrix1_data (
  vulnerability_id UUID NOT NULL REFERENCES vulnerabilities(id) ON DELETE CASCADE,
  asset_id UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
  value INTEGER NOT NULL CHECK (value >= 0 AND value <= 3),
  PRIMARY KEY (vulnerability_id, asset_id)
);

-- ============================================
-- 7. TABLE: matrix2_data (Vulnerability × Threat)
-- ============================================
CREATE TABLE IF NOT EXISTS matrix2_data (
  threat_id UUID NOT NULL REFERENCES threats(id) ON DELETE CASCADE,
  vulnerability_id UUID NOT NULL REFERENCES vulnerabilities(id) ON DELETE CASCADE,
  value INTEGER NOT NULL CHECK (value >= 0 AND value <= 3),
  PRIMARY KEY (threat_id, vulnerability_id)
);

-- ============================================
-- 8. TABLE: matrix3_data (Threat × Control)
-- ============================================
CREATE TABLE IF NOT EXISTS matrix3_data (
  control_id UUID NOT NULL REFERENCES controls(id) ON DELETE CASCADE,
  threat_id UUID NOT NULL REFERENCES threats(id) ON DELETE CASCADE,
  value INTEGER NOT NULL CHECK (value >= 0 AND value <= 3),
  PRIMARY KEY (control_id, threat_id)
);

-- ============================================
-- INSERT DATA DUMMY (OPTIONAL)
-- ============================================

-- Insert Assets
INSERT INTO assets (nama, kategori, jenis, nilai) VALUES
('Server Database', 'IT', 'Tangible', 50000000),
('Komputer Administrasi', 'Hardware', 'Tangible', 15000000),
('Jaringan LAN', 'Network', 'Tangible', 20000000),
('Sistem SIMRS', 'Software', 'Tangible', 75000000),
('Data Rekam Medis Pasien', 'Data', 'Intangible', 100000000),
('Data Keuangan', 'Data', 'Intangible', 80000000),
('Reputasi Rumah Sakit', 'Bisnis', 'Intangible', 120000000),
('Informasi Rahasia Pasien', 'Data', 'Intangible', 90000000);

-- Insert Vulnerabilities
INSERT INTO vulnerabilities (nama) VALUES
('Sistem Operasi Belum Dipatch'),
('Tidak Ada Sistem Backup'),
('Password Policy Lemah'),
('Tidak Ada Enkripsi Data'),
('Akses Kontrol Tidak Memadai'),
('Jaringan Tidak Tersegmentasi');

-- Insert Threats
INSERT INTO threats (nama, deskripsi, kategori) VALUES
('Hardware Failure', 'Kegagalan perangkat keras', 'Technical'),
('Software Failure', 'Kegagalan perangkat lunak', 'Technical'),
('Theft', 'Pencurian perangkat', 'Physical'),
('DoS', 'Denial of Service', 'Cyber'),
('Virus', 'Serangan virus/malware', 'Cyber'),
('Insider', 'Ancaman dari dalam', 'Human'),
('Intrusion', 'Intrusi sistem', 'Cyber');

-- Insert Controls
INSERT INTO controls (nama, deskripsi, jenis) VALUES
('IDS', 'Intrusion Detection System', 'Detective'),
('Antivirus', 'Software antivirus', 'Preventive'),
('Firewall', 'Network firewall', 'Preventive'),
('Redundant Server', 'Server cadangan', 'Preventive'),
('Spare PC', 'PC cadangan', 'Corrective'),
('Garansi', 'Garansi perangkat', 'Corrective'),
('Asuransi', 'Asuransi aset', 'Corrective'),
('Kontrol Fisik', 'Security fisik', 'Preventive'),
('Kebijakan IT', 'Kebijakan keamanan IT', 'Preventive');

-- ============================================
-- ROW LEVEL SECURITY (RLS) - OPTIONAL
-- ============================================

-- Enable RLS on all tables
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE vulnerabilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE vulnerability_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE threats ENABLE ROW LEVEL SECURITY;
ALTER TABLE controls ENABLE ROW LEVEL SECURITY;
ALTER TABLE matrix1_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE matrix2_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE matrix3_data ENABLE ROW LEVEL SECURITY;

-- Policy: Allow all operations for authenticated users
CREATE POLICY "Allow all for authenticated users" ON assets FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow all for authenticated users" ON vulnerabilities FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow all for authenticated users" ON vulnerability_assets FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow all for authenticated users" ON threats FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow all for authenticated users" ON controls FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow all for authenticated users" ON matrix1_data FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow all for authenticated users" ON matrix2_data FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow all for authenticated users" ON matrix3_data FOR ALL USING (auth.role() = 'authenticated');

-- Policy: Allow public read (optional - untuk demo)
-- Uncomment jika ingin data bisa dibaca tanpa login
-- CREATE POLICY "Allow public read" ON assets FOR SELECT USING (true);
-- CREATE POLICY "Allow public read" ON vulnerabilities FOR SELECT USING (true);
-- CREATE POLICY "Allow public read" ON threats FOR SELECT USING (true);
-- CREATE POLICY "Allow public read" ON controls FOR SELECT USING (true);
