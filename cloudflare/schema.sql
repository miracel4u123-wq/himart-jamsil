CREATE TABLE IF NOT EXISTS metrics (
 product_id TEXT PRIMARY KEY,
 views INTEGER NOT NULL DEFAULT 0 CHECK(views>=0),
 consults INTEGER NOT NULL DEFAULT 0 CHECK(consults>=0)
);
CREATE TABLE IF NOT EXISTS inventory (
 product_id TEXT PRIMARY KEY,
 available INTEGER NOT NULL CHECK(available>=0),
 total INTEGER NOT NULL CHECK(total>=available)
);
-- Enter verified stock only. No synthetic starting stock, automatic restock, or decrement on inquiry.
-- Example syntax (replace quantities with verified inventory before execution):
-- INSERT INTO inventory(product_id,available,total) VALUES('s10steam-tank',?,?)
-- ON CONFLICT(product_id) DO UPDATE SET available=excluded.available,total=excluded.total;
