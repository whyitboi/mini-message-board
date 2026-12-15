import { Client } from "pg";

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    username VARCHAR(255) NOT NULL,
    text TEXT NOT NULL,
    added TIMESTAMPTZ NOT NULL DEFAULT NOW())

INSERT INTO message (usernames, text)
VALUES
    ('Paul', 'I recognize your fottsteps, old man'),
    ('Muadib', 'May thy knife chip and shatter'),
    ('Usul', 'You know I don't believe in all that Stilgar'),
`;
