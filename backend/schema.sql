-- 1. Latest News (supports up to 5 images + 1 Word document)
CREATE TABLE IF NOT EXISTS news (
    id SERIAL PRIMARY KEY,
    title_en VARCHAR(255) NOT NULL,
    title_si VARCHAR(255),
    content_en TEXT NOT NULL,
    content_si TEXT,
    images JSONB DEFAULT '[]'::jsonb,
    word_doc_url TEXT,
    word_doc_name VARCHAR(255),
    published_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Safely add any missing columns if the 'news' table already exists
ALTER TABLE news
ADD COLUMN IF NOT EXISTS title_si VARCHAR(255),
ADD COLUMN IF NOT EXISTS content_si TEXT,
ADD COLUMN IF NOT EXISTS images JSONB DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS word_doc_url TEXT,
ADD COLUMN IF NOT EXISTS word_doc_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS published_date DATE DEFAULT CURRENT_DATE;

-- 2. FAQs
CREATE TABLE IF NOT EXISTS faqs (
    id SERIAL PRIMARY KEY,
    question_en TEXT NOT NULL,
    answer_en TEXT NOT NULL,
    question_si TEXT,
    answer_si TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Featured Programs (supports image file upload)
CREATE TABLE IF NOT EXISTS programs (
    id SERIAL PRIMARY KEY,
    badge VARCHAR(100) NOT NULL,
    title_en VARCHAR(255) NOT NULL,
    subtitle_si VARCHAR(255),
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Leading Representatives (supports photo file upload)
CREATE TABLE IF NOT EXISTS leaders (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(255) NOT NULL,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Policy & Resource Documents (PDFs)
CREATE TABLE IF NOT EXISTS documents (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_path TEXT NOT NULL,
    file_size VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Event Photo Gallery (Auto-Scrolling Marquee)
CREATE TABLE IF NOT EXISTS gallery (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255),
    image_url TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. YouTube Videos & Media Grid
CREATE TABLE IF NOT EXISTS videos (
    id SERIAL PRIMARY KEY,
    category VARCHAR(100) NOT NULL,
    title VARCHAR(255) NOT NULL,
    youtube_id VARCHAR(100) NOT NULL,
    thumbnail_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);