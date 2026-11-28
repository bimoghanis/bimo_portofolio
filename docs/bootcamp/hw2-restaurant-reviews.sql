-- ============================================================
-- HW2: Managing SQL Data - restaurant_reviews
-- Digital Skola (Versi Disesuaikan Skema Codespace)
-- ============================================================

-- ============================================================
-- A. DATABASE SETUP
-- ============================================================

-- 1. Create database & switch (jika buat dari awal)
-- CREATE DATABASE restaurant_reviews;
-- \c restaurant_reviews;

-- 2a. Create table: restaurant
CREATE TABLE IF NOT EXISTS restaurant (
    id             SERIAL PRIMARY KEY,
    name           VARCHAR(50)  NOT NULL,
    street_address VARCHAR(50),
    description    VARCHAR(250)
);

-- 2b. Create table: review (kolom FK: restaurant, dengan ON DELETE CASCADE)
CREATE TABLE IF NOT EXISTS review (
    id          SERIAL PRIMARY KEY,
    restaurant  INT          NOT NULL,
    user_name   VARCHAR(30)  NOT NULL,
    rating      INT          CHECK (rating BETWEEN 1 AND 5),
    review_text VARCHAR(500),
    review_date TIMESTAMP    DEFAULT NOW(),
    CONSTRAINT fk_restaurant
        FOREIGN KEY (restaurant)
        REFERENCES restaurant(id)
        ON DELETE CASCADE
);

-- ============================================================
-- B. INSERTING SAMPLE DATA
-- ============================================================

-- 1. Insert 4 restoran (>=3 restoran)
INSERT INTO restaurant (name, street_address, description) VALUES
    ('Warung Nusantara',   'Jl. Sudirman No. 10, Jakarta',       'Kuliner tradisional khas Nusantara dengan menu lezat.'),
    ('Sakura Ramen House', 'Jl. Gatot Subroto No. 25, Jakarta',  'Kedai ramen khas Jepang dengan kuah tonkotsu gurih.'),
    ('La Bella Trattoria', 'Jl. Kemang Raya No. 5, Jakarta',     'Trattoria Italia autentik dengan pasta dan pizza.'),
    ('Sate Maranggi Khas', 'Jl. Otista No. 88, Purwakarta',      'Sate maranggi sapi empuk khas Purwakarta.');

-- 2. Insert 6 review (>=5 review, kolom FK: restaurant)
INSERT INTO review (restaurant, user_name, rating, review_text, review_date) VALUES
    (1, 'Budi Santoso', 5, 'Makanannya enak banget! Nasi gudegnya juara.', '2024-10-01 12:30:00'),
    (1, 'Siti Rahayu',  4, 'Tempat bersih dan porsi pas.',                 '2024-10-05 18:00:00'),
    (2, 'Kevin Tanaka', 5, 'Best ramen in town! Kuahnya mantap.',          '2024-10-10 13:15:00'),
    (2, 'Amanda Putri', 3, 'Ramen enak tapi antrenya lumayan lama.',       '2024-10-12 19:45:00'),
    (3, 'Marco Rossi',  5, 'Authentic Italian flavors! Carbonara terbaik.','2024-10-15 20:00:00'),
    (3, 'Dewi Lestari', 4, 'Pizza renyah dan suasana sangat nyaman.',      '2024-10-18 19:00:00');

-- Verifikasi data sample
SELECT * FROM restaurant;
SELECT * FROM review;

-- ============================================================
-- C. CRUD OPERATIONS
-- ============================================================

-- ----- C1. CREATE (Insert) -----
-- Insert 1 restoran baru
INSERT INTO restaurant (name, street_address, description)
VALUES ('Padang Express', 'Jl. Thamrin No. 30, Jakarta', 'Rumah makan Padang autentik Minang lauk lengkap.');

-- Insert 1 review baru untuk restoran id = 4
INSERT INTO review (restaurant, user_name, rating, review_text, review_date)
VALUES (4, 'Rizky Fauzan', 5, 'Sate marangginya empuk dan bumbu meresap!', NOW());

-- ----- C2. READ (Select) -----
-- 1. Semua review untuk specific restaurant (restaurant = 1)
SELECT *
FROM review
WHERE restaurant = 1;

-- 2. Semua review dengan rating >= 4
SELECT *
FROM review
WHERE rating >= 4;

-- 3. JOIN restaurant dan review
SELECT
    r.id         AS restaurant_id,
    r.name       AS restaurant_name,
    r.street_address,
    rv.user_name,
    rv.rating,
    rv.review_text,
    rv.review_date
FROM restaurant r
LEFT JOIN review rv ON r.id = rv.restaurant
ORDER BY r.id, rv.review_date;

-- ----- C3. UPDATE -----
-- 1. Update description restoran (id = 2)
UPDATE restaurant
SET description = 'Kedai ramen premium Jepang dengan tonkotsu & spicy miso broth pilihan.'
WHERE id = 2;

-- Verifikasi update restoran
SELECT * FROM restaurant WHERE id = 2;

-- 2. Update rating review tertentu (id = 4)
UPDATE review
SET rating = 4
WHERE id = 4;

-- Verifikasi update review
SELECT * FROM review WHERE id = 4;

-- ----- C4. DELETE -----
-- 1. Delete satu review berdasarkan id (id = 6)
DELETE FROM review
WHERE id = 6;

-- Verifikasi review terhapus
SELECT * FROM review;

-- 2. Delete restoran (id = 4) dan uji CASCADE delete pada review-nya
DELETE FROM restaurant
WHERE id = 4;

-- Verifikasi: review milik restaurant = 4 otomatis ikut terhapus (hasil 0 rows)
SELECT * FROM review WHERE restaurant = 4;
SELECT * FROM restaurant;

-- ============================================================
-- D. ADDITIONAL QUERIES
-- ============================================================

-- D1. Restoran dengan rata-rata rating tertinggi
SELECT
    r.id,
    r.name,
    ROUND(AVG(rv.rating), 2) AS avg_rating
FROM restaurant r
JOIN review rv ON r.id = rv.restaurant
GROUP BY r.id, r.name
ORDER BY avg_rating DESC
LIMIT 1;

-- D2. Jumlah review per restoran
SELECT
    r.id,
    r.name,
    COUNT(rv.id) AS total_reviews
FROM restaurant r
LEFT JOIN review rv ON r.id = rv.restaurant
GROUP BY r.id, r.name
ORDER BY total_reviews DESC;

-- D3. Review paling baru untuk setiap restoran
SELECT DISTINCT ON (r.id)
    r.id         AS restaurant_id,
    r.name       AS restaurant_name,
    rv.user_name,
    rv.rating,
    rv.review_text,
    rv.review_date
FROM restaurant r
JOIN review rv ON r.id = rv.restaurant
ORDER BY r.id, rv.review_date DESC;

-- ============================================================
-- EXTRA CREDIT (Optional)
-- ============================================================

-- 1. Buat tabel menu
CREATE TABLE IF NOT EXISTS menu (
    id          SERIAL PRIMARY KEY,
    restaurant  INT          NOT NULL,
    item_name   VARCHAR(100) NOT NULL,
    description VARCHAR(300),
    price       NUMERIC(10, 2),
    CONSTRAINT fk_menu_restaurant
        FOREIGN KEY (restaurant)
        REFERENCES restaurant(id)
        ON DELETE CASCADE
);

-- Insert minimal 3 menu per restoran
INSERT INTO menu (restaurant, item_name, description, price) VALUES
    -- Warung Nusantara (id = 1)
    (1, 'Nasi Gudeg',        'Nasi gudeg khas Yogya dengan ayam dan krecek.',   35000),
    (1, 'Soto Betawi',       'Soto santan khas Jakarta dengan emping renyah.',  30000),
    (1, 'Rendang Sapi',      'Rendang daging sapi bumbu rempah Minang.',        45000),
    -- Sakura Ramen House (id = 2)
    (2, 'Tonkotsu Ramen',    'Ramen kuah kaldu tulang babi gurih dengan chashu.',75000),
    (2, 'Spicy Miso Ramen',  'Kuah miso pedas dengan jagung manis dan butter.', 70000),
    (2, 'Gyoza Panggang',    'Pangsit isi daging dan sayur khas Jepang 6 pcs.', 35000),
    -- La Bella Trattoria (id = 3)
    (3, 'Spaghetti Carbonara','Pasta carbonara creamy dengan saus pecorino.',    95000),
    (3, 'Pizza Margherita',  'Pizza kayu bakar dengan mozzarella dan basil.',   85000),
    (3, 'Tiramisu Klasik',   'Dessert khas Italia dengan kopi espresso.',       55000);

-- 2. Query restoran + menu + rata-rata rating
SELECT
    r.name          AS restaurant_name,
    m.item_name     AS menu_item,
    m.price,
    ROUND(AVG(rv.rating), 2) AS avg_rating
FROM restaurant r
LEFT JOIN menu   m  ON r.id = m.restaurant
LEFT JOIN review rv ON r.id = rv.restaurant
GROUP BY r.id, r.name, m.id, m.item_name, m.price
ORDER BY r.id, m.id;
