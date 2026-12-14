import sqlite3

SCHEMA = """
CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL UNIQUE,
    pages INTEGER NOT NULL CHECK (pages > 0)
)
"""

def initialize(path):
    db = sqlite3.connect(path)
    try:
        db.execute(SCHEMA)
        db.commit()
    finally:
        db.close()

class Repository:
    def __init__(self, db):
        self.db = db

    def get(self, book_id):
        row = self.db.execute(
            "SELECT id, title, pages FROM books WHERE id = ?", (book_id,)
        ).fetchone()
        return dict(row) if row is not None else None

    def list(self, offset, limit, q):
        rows = self.db.execute(
            "SELECT id, title, pages FROM books "
            "WHERE instr(lower(title), lower(?)) > 0 OR ? = '' "
            "ORDER BY id LIMIT ? OFFSET ?", (q, q, limit, offset)
        )
        return [dict(row) for row in rows]

    def add(self, title, pages):
        with self.db:
            cur = self.db.execute(
                "INSERT INTO books(title, pages) VALUES (?, ?)", (title, pages)
            )
        return self.get(cur.lastrowid)

    def replace(self, book_id, title, pages):
        with self.db:
            cur = self.db.execute(
                "UPDATE books SET title = ?, pages = ? WHERE id = ?",
                (title, pages, book_id)
            )
        return self.get(book_id) if cur.rowcount else None

    def delete(self, book_id):
        with self.db:
            cur = self.db.execute("DELETE FROM books WHERE id = ?", (book_id,))
        return bool(cur.rowcount)
