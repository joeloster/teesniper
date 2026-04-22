DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS watches;

CREATE TABLE users (
    id TEXT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE watches (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    date DATE NOT NULL,
    from_start_time TIME NOT NULL,
    to_start_time TIME NOT NULL,
    players INTEGER NOT NULL,
    is_notified BOOLEAN NOT NULL DEFAULT 0 CHECK (is_notified IN (0, 1)),
    is_active BOOLEAN NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

INSERT INTO users (id, email, password) VALUES ('123', 'joel.osterdahl16@gmail.com', 'joel123');
INSERT INTO watches (id, user_id, date, from_start_time, to_start_time, players) VALUES ('watch1', '123', '2026-04-23', '06:00:00', '08:00:00', 2);

-- can i delete row if to_start_time is in the past? yes, but we can also just set is_active to false and keep it for historical purposes.
-- how? we can have a cron job that runs every hour and sets is_active to false for any watches where to_start_time is in the past. this way we keep the data for historical purposes but it won't be considered for matching anymore.