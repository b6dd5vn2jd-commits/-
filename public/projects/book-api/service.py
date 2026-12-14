import sqlite3

class NotFound(Exception):
    pass

class Conflict(Exception):
    pass

class InvalidBook(Exception):
    pass

class BookService:
    def __init__(self, repository):
        self.repository = repository

    def get(self, book_id):
        item = self.repository.get(book_id)
        if item is None:
            raise NotFound()
        return item

    def list(self, offset, limit, q):
        return self.repository.list(offset, limit, q)

    def add(self, title, pages):
        self.validate(title, pages)
        try:
            return self.repository.add(title, pages)
        except sqlite3.IntegrityError as exc:
            raise Conflict() from exc

    def patch(self, book_id, changes):
        existing = self.get(book_id)
        if not changes or any(value is None for value in changes.values()):
            raise InvalidBook()
        title = changes.get("title", existing["title"])
        pages = changes.get("pages", existing["pages"])
        self.validate(title, pages)
        try:
            item = self.repository.replace(book_id, title, pages)
        except sqlite3.IntegrityError as exc:
            raise Conflict() from exc
        if item is None:
            raise NotFound()
        return item

    def delete(self, book_id):
        if not self.repository.delete(book_id):
            raise NotFound()

    @staticmethod
    def validate(title, pages):
        if not isinstance(title, str) or not title.strip() or type(pages) is not int or pages <= 0:
            raise InvalidBook()
