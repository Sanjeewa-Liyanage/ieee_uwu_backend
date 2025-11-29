-- excom table schema for Supabase/PostgreSQL
CREATE TABLE excom (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    position TEXT NOT NULL,
    description TEXT,
    linkedin TEXT,
    facebook TEXT,
    instagram TEXT,
    x TEXT,
    chapter_id INT8 REFERENCES chapters(id),
    year INT NOT NULL
);