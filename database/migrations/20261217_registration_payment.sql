-- Run after database/schema.sql in the Supabase SQL editor.
BEGIN;

ALTER TABLE players ADD COLUMN IF NOT EXISTS street_name TEXT;
ALTER TABLE players DROP CONSTRAINT IF EXISTS players_village_street_check;
ALTER TABLE players ADD CONSTRAINT players_village_street_check CHECK (
  village IS NULL
  OR (village = 'Gadelavalasa' AND street_name IS NOT NULL AND street_name IN ('BC COLONY','SC COLONY','PEDDA VEEDHI','KOTHA VEEDHI','NADIMI VEEDHI','RAMAYYAPETA'))
  OR (village = 'Reddiyavalasa' AND street_name IS NULL)
) NOT VALID;

CREATE TABLE IF NOT EXISTS registration_payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE RESTRICT,
  amount INTEGER NOT NULL DEFAULT 200 CHECK (amount = 200),
  payment_option VARCHAR(20) NOT NULL CHECK (payment_option IN ('cash','pay_later')),
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','paid')),
  paid_at TIMESTAMPTZ,
  verified_by UUID REFERENCES users(id),
  admin_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE players ALTER COLUMN payment_status SET DEFAULT 'pending';

CREATE INDEX IF NOT EXISTS registration_payments_status_created_idx ON registration_payments(status, created_at DESC);
CREATE INDEX IF NOT EXISTS registration_payments_player_idx ON registration_payments(player_id);
ALTER TABLE registration_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS users_self_read ON users;
CREATE POLICY users_self_read ON users FOR SELECT TO authenticated USING (id = auth.uid());
DROP POLICY IF EXISTS players_admin_registration_read ON players;
CREATE POLICY players_admin_registration_read ON players FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM users u WHERE u.id = auth.uid() AND u.role IN ('super_admin','admin','management')));
DROP POLICY IF EXISTS registration_payments_admin_read ON registration_payments;
CREATE POLICY registration_payments_admin_read ON registration_payments FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM users u WHERE u.id = auth.uid() AND u.role IN ('super_admin','admin','management')));
COMMIT;
