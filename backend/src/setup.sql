DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS watches;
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

CREATE TABLE courses (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    club_id TEXT NOT NULL,
    club_name TEXT NOT NULL,
    origin_url TEXT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO courses (id, name, club_id, club_name, origin_url) VALUES ('98369cac-d4bb-4671-931f-db10201ba1a5', 'Trockshammar 18-hål', '13794bff-9231-4dd9-bea0-283076683c0e', 'Trockshammar GK', 'https://www.troxhammargk.se');
INSERT INTO courses (id, name, club_id, club_name, origin_url) VALUES ('6ef4963d-b67c-4071-ad8d-38550aeddbb6', 'Trockshammar 12-hål', '13794bff-9231-4dd9-bea0-283076683c0e', 'Trockshammar GK', 'https://www.troxhammargk.se');