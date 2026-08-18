-- ============================================
-- STOCK NEWS DATABASE SCHEMA (PostgreSQL)
-- ============================================

CREATE TABLE IF NOT EXISTS companies (
    id SERIAL PRIMARY KEY,
    symbol VARCHAR(10) UNIQUE NOT NULL,   -- e.g. AAPL, TSLA
    name VARCHAR(100) NOT NULL,
    sector VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS news_articles (
    id SERIAL PRIMARY KEY,
    company_id INTEGER REFERENCES companies(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    summary TEXT,
    sentiment VARCHAR(20) DEFAULT 'neutral',  -- positive / negative / neutral
    source VARCHAR(100),
    published_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS watchlist (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    company_id INTEGER REFERENCES companies(id) ON DELETE CASCADE,
    added_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, company_id)
);

-- Sample seed data
INSERT INTO companies (symbol, name, sector) VALUES
    ('AAPL', 'Apple Inc.', 'Technology'),
    ('TSLA', 'Tesla Inc.', 'Automotive'),
    ('MSFT', 'Microsoft Corp.', 'Technology')
ON CONFLICT (symbol) DO NOTHING;

INSERT INTO news_articles (company_id, title, summary, sentiment, source) VALUES
    (1, 'Apple beats Q3 earnings estimates', 'Strong iPhone sales drive revenue growth.', 'positive', 'Reuters'),
    (2, 'Tesla recalls vehicles over software bug', 'Company issues over-the-air fix.', 'negative', 'Bloomberg'),
    (3, 'Microsoft expands AI cloud services', 'Azure AI adoption grows across enterprises.', 'positive', 'CNBC');
