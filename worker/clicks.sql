CREATE TABLE IF NOT EXISTS clicks (day TEXT, app TEXT, button TEXT, total INTEGER NOT NULL, PRIMARY KEY (day, app, button));
