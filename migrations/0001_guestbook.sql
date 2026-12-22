CREATE TABLE guestbook_entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL CHECK (length(name) BETWEEN 1 AND 32),
    message TEXT NOT NULL CHECK (length(message) BETWEEN 1 AND 500),
    created_at INTEGER NOT NULL
);

CREATE INDEX guestbook_entries_created_at ON guestbook_entries (created_at DESC);

CREATE TABLE guestbook_rate_limits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ip_hash TEXT NOT NULL,
    created_at INTEGER NOT NULL
);

CREATE INDEX guestbook_rate_limits_ip_created_at
    ON guestbook_rate_limits (ip_hash, created_at);
