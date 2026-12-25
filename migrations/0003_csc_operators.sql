CREATE TABLE IF NOT EXISTS csc_operators (id INTEGER PRIMARY KEY AUTOINCREMENT, operator_name TEXT NOT NULL, village_taluka TEXT NOT NULL, phone_number TEXT NOT NULL, operator_type TEXT NOT NULL DEFAULT 'CSC', state TEXT NOT NULL DEFAULT '', active INTEGER NOT NULL DEFAULT 1);
CREATE INDEX IF NOT EXISTS idx_csc_operators_location ON csc_operators(state, village_taluka, active);
