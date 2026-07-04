-- ==========================================
-- FINAL PROJECT UAS IF4A
-- Jafar Khotob Al Fadil
-- NIM : 24EO10015
-- Database : Supabase PostgreSQL
-- ==========================================

-- ==========================
-- USERS
-- ==========================
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role VARCHAR(20) DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- ==========================
-- PROFILE
-- ==========================
CREATE TABLE IF NOT EXISTS profile (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(150) NOT NULL,
    nim VARCHAR(20),
    title VARCHAR(100),
    bio TEXT,
    photo TEXT,
    cv_url TEXT,
    email VARCHAR(150),
    phone VARCHAR(30),
    location VARCHAR(100),
    github TEXT,
    linkedin TEXT,
    instagram TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- ==========================
-- SKILLS
-- ==========================
CREATE TABLE IF NOT EXISTS skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    skill_name VARCHAR(100) NOT NULL,
    level INTEGER DEFAULT 80,
    icon TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- ==========================
-- PORTFOLIO
-- ==========================
CREATE TABLE IF NOT EXISTS portfolio (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    description TEXT,
    image TEXT,
    technology TEXT,
    github_link TEXT,
    demo_link TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- ==========================
-- ARTICLES
-- ==========================
CREATE TABLE IF NOT EXISTS articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    slug VARCHAR(250) UNIQUE,
    image TEXT,
    content TEXT,
    author VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- ==========================
-- EXPERIENCE
-- ==========================
CREATE TABLE IF NOT EXISTS experience (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company VARCHAR(150),
    position VARCHAR(150),
    start_date DATE,
    end_date DATE,
    description TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- ==========================
-- EDUCATION
-- ==========================
CREATE TABLE IF NOT EXISTS education (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school VARCHAR(150),
    degree VARCHAR(100),
    major VARCHAR(100),
    start_year INTEGER,
    end_year INTEGER,
    description TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- ==========================
-- CONTACTS
-- ==========================
CREATE TABLE IF NOT EXISTS contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- ==========================
-- NOTIFICATIONS
-- ==========================
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200),
    body TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- ==========================
-- PWA SUBSCRIPTIONS
-- ==========================
CREATE TABLE IF NOT EXISTS push_subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    endpoint TEXT NOT NULL,
    p256dh TEXT NOT NULL,
    auth TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- ==========================
-- UPDATE TRIGGER
-- ==========================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER profile_updated_at
BEFORE UPDATE ON profile
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER portfolio_updated_at
BEFORE UPDATE ON portfolio
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER articles_updated_at
BEFORE UPDATE ON articles
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- ==========================================
-- DATA AWAL PROFILE
-- ==========================================

INSERT INTO profile (
    full_name,
    nim,
    title,
    bio,
    email,
    location,
    github
)
VALUES (
    'Jafar Khotob Al Fadil',
    '24EO10015',
    'Frontend & Backend Developer',
    'Mahasiswa semester 4 dari Program Studi Informatika di Universitas Nahdlatul Ulama Al-Ghazali Cilacap (UNUGHA), yang memiliki minat pada pengembangan website, React, Node.js, dan UI/UX Design.',
    'jafar@example.com',
    'Gandrungmangu, Cilacap',
    'https://github.com/KentosBaik'
);
