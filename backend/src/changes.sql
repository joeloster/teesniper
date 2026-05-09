CREATE TABLE clubs (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    origin_url TEXT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO clubs (id, name, origin_url) VALUES ('13794bff-9231-4dd9-bea0-283076683c0e', 'Trockshammar GK', 'https://www.troxhammargk.se');
INSERT INTO clubs (id, name, origin_url) VALUES ('40acb3f2-514e-4971-83df-b2f44c568f0f', 'Mälarö GK', 'https://www.malarogk.se');
INSERT INTO clubs (id, name, origin_url) VALUES ('8b4b61ba-cecc-484e-baac-a64392d83c80', 'Salems GK', 'https://www.salemsgk.se');

INSERT INTO courses (id, name, club_id, club_name, origin_url) VALUES ('beff80b6-a582-46da-8dd8-66d81a9b1d48', '18-hålsbanan', '40acb3f2-514e-4971-83df-b2f44c568f0f', 'Mälarö GK', 'https://www.malarogk.se');
INSERT INTO courses (id, name, club_id, club_name, origin_url) VALUES ('6836f88b-d156-4f61-8e51-0d31a53e0e6b', '9-hålsbanan', '40acb3f2-514e-4971-83df-b2f44c568f0f', 'Mälarö GK', 'https://www.malarogk.se');
INSERT INTO courses (id, name, club_id, club_name, origin_url) VALUES ('f0c3b68f-13c5-4181-9a83-4da9cb9ee282', '18-hålsbanan', '8b4b61ba-cecc-484e-baac-a64392d83c80', 'Salems GK', 'https://www.salemsgk.se');
INSERT INTO courses (id, name, club_id, club_name, origin_url) VALUES ('03dd84ab-611a-49e4-a542-318676332a6f', '9-hålsbanan', '8b4b61ba-cecc-484e-baac-a64392d83c80', 'Salems GK', 'https://www.salemsgk.se');