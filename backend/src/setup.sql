DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS watches;
DROP TABLE IF EXISTS clubs;
DROP TABLE IF EXISTS courses;

CREATE TABLE users (
    id TEXT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE watches (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    date DATE NOT NULL,
    from_start_time TIME NOT NULL,
    to_start_time TIME NOT NULL,
    players INTEGER NOT NULL,
    course_id TEXT NOT NULL,
    is_notified BOOLEAN NOT NULL DEFAULT 0 CHECK (is_notified IN (0, 1)),
    is_active BOOLEAN NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE TABLE clubs (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    origin_url TEXT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE courses (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    club_id TEXT NOT NULL,
    club_name TEXT NOT NULL,
    origin_url TEXT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO clubs (id, name, origin_url) VALUES ('13794bff-9231-4dd9-bea0-283076683c0e', 'Trockshammar GK', 'https://www.troxhammargk.se');
INSERT INTO clubs (id, name, origin_url) VALUES ('40acb3f2-514e-4971-83df-b2f44c568f0f', 'Mälarö GK', 'https://www.malarogk.se');
INSERT INTO clubs (id, name, origin_url) VALUES ('8b4b61ba-cecc-484e-baac-a64392d83c80', 'Salems GK', 'https://www.salemsgk.se');

INSERT INTO courses (id, name, club_id, club_name, origin_url) VALUES ('98369cac-d4bb-4671-931f-db10201ba1a5', 'Trockshammar 18-hål', '13794bff-9231-4dd9-bea0-283076683c0e', 'Trockshammar GK', 'https://www.troxhammargk.se');
INSERT INTO courses (id, name, club_id, club_name, origin_url) VALUES ('6ef4963d-b67c-4071-ad8d-38550aeddbb6', 'Trockshammar 12-hål', '13794bff-9231-4dd9-bea0-283076683c0e', 'Trockshammar GK', 'https://www.troxhammargk.se');
INSERT INTO courses (id, name, club_id, club_name, origin_url) VALUES ('beff80b6-a582-46da-8dd8-66d81a9b1d48', '18-hålsbanan', '40acb3f2-514e-4971-83df-b2f44c568f0f', 'Mälarö GK', 'https://www.malarogk.se');
INSERT INTO courses (id, name, club_id, club_name, origin_url) VALUES ('6836f88b-d156-4f61-8e51-0d31a53e0e6b', '9-hålsbanan', '40acb3f2-514e-4971-83df-b2f44c568f0f', 'Mälarö GK', 'https://www.malarogk.se');
INSERT INTO courses (id, name, club_id, club_name, origin_url) VALUES ('f0c3b68f-13c5-4181-9a83-4da9cb9ee282', '18-hålsbanan', '8b4b61ba-cecc-484e-baac-a64392d83c80', 'Salems GK', 'https://www.salemsgk.se');
INSERT INTO courses (id, name, club_id, club_name, origin_url) VALUES ('03dd84ab-611a-49e4-a542-318676332a6f', '9-hålsbanan', '8b4b61ba-cecc-484e-baac-a64392d83c80', 'Salems GK', 'https://www.salemsgk.se');