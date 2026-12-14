import json
import sqlite3
from copy import deepcopy
from .domain import Library


class MemoryRepository:
    def __init__(self, library: Library):
        self.library = library

    def get(self) -> Library:
        return deepcopy(self.library)

    def save(self, library: Library) -> None:
        self.library = deepcopy(library)


class MemoryUow:
    def __init__(self, initial: Library):
        self._stored = MemoryRepository(initial)

    def __enter__(self):
        self.repository = MemoryRepository(self._stored.get())
        return self

    def commit(self):
        self._stored.save(self.repository.get())

    def __exit__(self, exc_type, exc, tb):
        # Uncommitted staged state is discarded.
        self.repository = MemoryRepository(self._stored.get())


class SqliteRepository:
    def __init__(self, connection):
        self.connection = connection

    def get(self) -> Library:
        row = self.connection.execute("SELECT data FROM library WHERE id = 1").fetchone()
        if row is None:
            raise LookupError("Библиотека ещё не создана")
        payload = json.loads(row[0])
        return Library(payload["stock"], {tuple(x) for x in payload["loans"]})

    def save(self, library: Library) -> None:
        payload = json.dumps({"stock": library.stock, "loans": sorted(library.loans)})
        self.connection.execute(
            "INSERT INTO library(id, data) VALUES(1, ?) "
            "ON CONFLICT(id) DO UPDATE SET data=excluded.data",
            (payload,),
        )


class SqliteUow:
    def __init__(self, path: str):
        self.path = path

    def __enter__(self):
        self.connection = sqlite3.connect(self.path)
        try:
            self.connection.execute("BEGIN IMMEDIATE")
            self.connection.execute("CREATE TABLE IF NOT EXISTS library (id INTEGER PRIMARY KEY, data TEXT NOT NULL)")
        except Exception:
            self.connection.close()
            raise
        self.repository = SqliteRepository(self.connection)
        return self

    def commit(self):
        self.connection.commit()

    def __exit__(self, exc_type, exc, tb):
        try:
            self.connection.rollback()
        finally:
            self.connection.close()
