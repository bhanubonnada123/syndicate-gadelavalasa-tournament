-- Syndicate Gadelavalasa Cricket Tournament 2027 Database Schema
-- PostgreSQL / Supabase compatible

-- Users and Authentication
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255),
    role VARCHAR(50) NOT NULL DEFAULT 'admin',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Franchises (Teams) - Six teams, auction purse ₹15,000 each
CREATE TABLE franchises (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    owner_name VARCHAR(255) NOT NULL,
    owner_email VARCHAR(255),
    owner_phone VARCHAR(50),
    logo_url TEXT,
    auction_purse INTEGER DEFAULT 15000,
    franchise_fee INTEGER DEFAULT 15000,
    budget_remaining INTEGER DEFAULT 15000,
    total_spent INTEGER DEFAULT 0,
    status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Confirmed tournament franchises and owners (2027)
INSERT INTO franchises (name, owner_name, auction_purse, franchise_fee, budget_remaining, total_spent, status)
VALUES
('JAGAN STRIKERS', 'JAGAN MOHAN RAO BONNADA', 15000, 15000, 15000, 0, 'active'),
('SINGAM SUPER HEROS', 'YANDRAPU SANKAR RAO', 15000, 15000, 15000, 0, 'active'),
('RAVI WARRIORS', 'PINNINTI RAVI KUMAR', 15000, 15000, 15000, 0, 'active'),
('SRI KINGS', 'MADDI SRI RAMULU', 15000, 15000, 15000, 0, 'active'),
('VASU CHALLENGERS', 'PINNINTI VASU', 15000, 15000, 15000, 0, 'active'),
('THE CREATIVE BOOTH XI''S', 'KODETI NAGA RAJU', 15000, 15000, 15000, 0, 'active');

-- Players - Only Gadelavalasa & Reddiyavalasa players eligible
CREATE TABLE players (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    age INTEGER,
    role VARCHAR(100),
    village VARCHAR(100) CHECK (village IN ('Gadelavalasa', 'Reddiyavalasa')),
    batting_style VARCHAR(100),
    bowling_style VARCHAR(100),
    mobile VARCHAR(50),
    email VARCHAR(255),
    address TEXT,
    registration_fee INTEGER DEFAULT 200,
    registration_status VARCHAR(50) DEFAULT 'pending',
    payment_status VARCHAR(50) DEFAULT 'unpaid',
    paid_half BOOLEAN DEFAULT FALSE,
    franchise_id UUID REFERENCES franchises(id),
    squad_number INTEGER,
    base_price INTEGER DEFAULT 200,
    profile_image_url TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tournament Settings
CREATE TABLE tournament_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tournament_name VARCHAR(255) DEFAULT 'Syndicate Gadelavalasa Cricket Tournament 2027',
    edition VARCHAR(50) DEFAULT '2027',
    match_format VARCHAR(50) DEFAULT 'T8',
    overs_per_side INTEGER DEFAULT 8,
    total_franchises INTEGER DEFAULT 6,
    franchise_fee INTEGER DEFAULT 15000,
    registration_fee INTEGER DEFAULT 200,
    registration_deadline DATE DEFAULT '2026-12-27',
    squad_size INTEGER DEFAULT 12,
    start_date DATE DEFAULT '2027-01-13',
    end_date DATE DEFAULT '2027-01-14',
    status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Fixtures / Matches
CREATE TABLE matches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    franchise1_id UUID REFERENCES franchises(id),
    franchise2_id UUID REFERENCES franchises(id),
    match_date DATE NOT NULL,
    match_time VARCHAR(50),
    venue VARCHAR(255),
    toss_winner_id UUID REFERENCES franchises(id),
    decision VARCHAR(50),
    result VARCHAR(50),
    winner_id UUID REFERENCES franchises(id),
    target INTEGER,
    status VARCHAR(50) DEFAULT 'scheduled',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Live Scores (Updated during matches)
CREATE TABLE live_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    match_id UUID REFERENCES matches(id),
    innings INTEGER DEFAULT 1,
    batting_team_id UUID REFERENCES franchises(id),
    bowling_team_id UUID REFERENCES franchises(id),
    runs INTEGER DEFAULT 0,
    wickets INTEGER DEFAULT 0,
    overs DECIMAL(5,2) DEFAULT 0.0,
    balls INTEGER DEFAULT 0,
    extras INTEGER DEFAULT 0,
    target INTEGER,
    current_run_rate DECIMAL(5,2) DEFAULT 0.0,
    required_run_rate DECIMAL(5,2) DEFAULT 0.0,
    last_over BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Player Batting Stats
CREATE TABLE batting_stats (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    match_id UUID REFERENCES matches(id),
    player_id UUID REFERENCES players(id),
    runs INTEGER DEFAULT 0,
    balls INTEGER DEFAULT 0,
    fours INTEGER DEFAULT 0,
    sixes INTEGER DEFAULT 0,
    strike_rate DECIMAL(5,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Player Bowling Stats
CREATE TABLE bowling_stats (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    match_id UUID REFERENCES matches(id),
    player_id UUID REFERENCES players(id),
    overs DECIMAL(4,1) DEFAULT 0.0,
    maidens INTEGER DEFAULT 0,
    runs INTEGER DEFAULT 0,
    wickets INTEGER DEFAULT 0,
    economy DECIMAL(5,2),
    dot_balls INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Points Table
CREATE TABLE points_table (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    franchise_id UUID REFERENCES franchises(id),
    matches INTEGER DEFAULT 0,
    won INTEGER DEFAULT 0,
    lost INTEGER DEFAULT 0,
    tied INTEGER DEFAULT 0,
    no_result INTEGER DEFAULT 0,
    points INTEGER DEFAULT 0,
    net_run_rate DECIMAL(6,3) DEFAULT 0.000,
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(franchise_id)
);

-- Player Auction Transactions
CREATE TABLE auction_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    player_id UUID REFERENCES players(id),
    franchise_id UUID REFERENCES franchises(id),
    winning_bid INTEGER NOT NULL,
    management_share INTEGER NOT NULL,
    player_share INTEGER NOT NULL,
    status VARCHAR(50) DEFAULT 'sold',
    payment_status VARCHAR(50) DEFAULT 'pending',
    auction_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    admin_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Auction Log (Audit trail for every auction action)
CREATE TABLE auction_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    player_id UUID REFERENCES players(id),
    franchise_id UUID REFERENCES franchises(id),
    action VARCHAR(50) NOT NULL,
    old_status VARCHAR(50),
    new_status VARCHAR(50),
    old_price INTEGER,
    new_price INTEGER,
    performed_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sponsors
CREATE TABLE sponsors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    logo_url TEXT,
    website VARCHAR(255),
    tier VARCHAR(50),
    amount INTEGER,
    sponsor_type VARCHAR(50) DEFAULT 'personal', -- personal, corporate, organization
    attribution_note TEXT,
    status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Announcements
CREATE TABLE announcements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    content TEXT,
    type VARCHAR(50) DEFAULT 'info',
    priority INTEGER DEFAULT 0,
    is_published BOOLEAN DEFAULT FALSE,
    publish_date TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Gallery
CREATE TABLE gallery_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    url TEXT NOT NULL,
    caption TEXT,
    category VARCHAR(50),
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Financial Ledger - Separate reports for each category
CREATE TABLE financial_ledger (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    description VARCHAR(255) NOT NULL,
    amount INTEGER NOT NULL,
    type VARCHAR(50) NOT NULL, -- income, expense
    category VARCHAR(50) NOT NULL, -- team_auction_purse, management_auction_income, player_auction_earnings, prize_money, sponsor_contribution, registration_fees
    reference VARCHAR(100),
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Prize Money Management
CREATE TABLE prize_money (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    prize_type VARCHAR(50) NOT NULL, -- first_prize, second_prize
    total_amount INTEGER NOT NULL,
    team_allocation INTEGER NOT NULL,
    player_allocation INTEGER NOT NULL,
    sponsor_name VARCHAR(255),
    sponsor_type VARCHAR(50),
    attribution_note TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Squad Management - Players assigned to franchises after auction
CREATE TABLE squads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    franchise_id UUID REFERENCES franchises(id),
    player_id UUID REFERENCES players(id),
    squad_number INTEGER,
    acquired_price INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Audit Logs - All financial changes logged
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    action VARCHAR(255) NOT NULL,
    table_name VARCHAR(100),
    record_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default tournament settings for 2027
INSERT INTO tournament_settings (tournament_name, edition, match_format, overs_per_side, total_franchises, franchise_fee, registration_fee, registration_deadline, squad_size, start_date, end_date)
VALUES ('Syndicate Gadelavalasa Cricket Tournament 2027', '2027', 'T8', 8, 6, 15000, 200, '2026-12-27', 12, '2027-01-13', '2027-01-14');

-- Insert default prize money
INSERT INTO prize_money (prize_type, total_amount, team_allocation, player_allocation, sponsor_name, sponsor_type, attribution_note)
VALUES
('first_prize', 48000, 43000, 5000, NULL, NULL, NULL),
('second_prize', 20000, 20000, 0, 'Bogi Sankarrao', 'personal', 'Second prize sponsored by Bogi Sankarrao, Sarpanch, Gadelavalasa - personal contribution');
INSERT INTO sponsors (name, logo_url, tier, amount, sponsor_type, attribution_note)
VALUES ('Bogi Sankarrao', 'public/assets/sri-bogi-sambamoorthy.jpeg', 'Tournament Sponsor', NULL, 'personal', 'Tournament sponsorship acknowledgement; contribution amount not provided.');
