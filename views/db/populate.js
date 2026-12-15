import { Client } from "pg";

const SQL = `
CREATE TABLE IF NOT EXISTS message (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    username VARCHAR(255),
    text VARCHAR (255),
    added VARCHAR (255))

INSERT INTO message (usernames, text, added)
VALUES
    ('Paul', 'I recognize your fottsteps, old man', TIMESTAMPTZ NOW()),
    ('Muadib', 'May thy knife chip and shatter', TIMESTAMPTZ NOW()),
    ('Usul', 'You know I don't believe in all that Stilgar', TIMESTAMPTZ NOW()),
`;
