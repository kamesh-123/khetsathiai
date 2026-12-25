CREATE TABLE IF NOT EXISTS shops (id INTEGER PRIMARY KEY AUTOINCREMENT, shop_name TEXT NOT NULL, village_taluka TEXT NOT NULL, phone_number TEXT NOT NULL, category TEXT NOT NULL DEFAULT 'Agri inputs', state TEXT NOT NULL DEFAULT '', active INTEGER NOT NULL DEFAULT 1);
CREATE INDEX IF NOT EXISTS idx_shops_location ON shops(state, village_taluka, active);
