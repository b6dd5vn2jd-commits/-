import tempfile
import unittest
from pathlib import Path
from bookflow.domain import Library
from bookflow.adapters import MemoryUow, SqliteUow
from bookflow.application import change_loan, available_books


class TestDomain(unittest.TestCase):
    def test_duplicate_rejected_without_mutation(self):
        lib = Library({"python": 2})
        lib.borrow("ada", "python")
        with self.assertRaises(ValueError):
            lib.borrow("ada", "python")
        self.assertEqual(lib.stock, {"python": 1})
        self.assertEqual(len(lib.events), 1)

    def test_invalid_return(self):
        lib = Library({"python": 1})
        with self.assertRaises(ValueError):
            lib.return_book("ada", "python")
        self.assertEqual(lib.stock, {"python": 1})
        self.assertEqual(lib.events, [])


class TestAdapters(unittest.TestCase):
    def scenario(self, uow):
        events = []
        change_loan(uow, "ada", "python", publish=events.append)
        self.assertEqual(available_books(uow), {})
        with self.assertRaises(ValueError):
            change_loan(uow, "bob", "python", publish=events.append)
        self.assertEqual(len(events), 1)
        change_loan(uow, "ada", "python", returning=True, publish=events.append)
        self.assertEqual(available_books(uow), {"python": 1})
        self.assertEqual([e.kind for e in events], ["borrowed", "returned"])
        with uow:
            lib = uow.repository.get()
            lib.borrow("bob", "python")
            uow.repository.save(lib)
            # no commit
        self.assertEqual(available_books(uow), {"python": 1})

    def test_memory_adapter(self):
        self.scenario(MemoryUow(Library({"python": 1})))

    def test_sqlite_adapter(self):
        with tempfile.TemporaryDirectory() as tmp:
            uow = SqliteUow(str(Path(tmp) / "test.db"))
            with uow:
                uow.repository.save(Library({"python": 1}))
                uow.commit()
            self.scenario(uow)
