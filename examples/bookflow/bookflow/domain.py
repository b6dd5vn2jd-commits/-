from dataclasses import dataclass, field


@dataclass(frozen=True)
class LoanChanged:
    kind: str
    reader: str
    book: str


@dataclass
class Library:
    stock: dict[str, int]
    loans: set[tuple[str, str]] = field(default_factory=set)
    events: list[LoanChanged] = field(default_factory=list, repr=False)

    def borrow(self, reader: str, book: str) -> None:
        pair = (reader, book)
        if self.stock.get(book, 0) <= 0 or pair in self.loans:
            raise ValueError("Нельзя выдать книгу")
        self.stock[book] -= 1
        self.loans.add(pair)
        self.events.append(LoanChanged("borrowed", reader, book))

    def return_book(self, reader: str, book: str) -> None:
        pair = (reader, book)
        if pair not in self.loans:
            raise ValueError("Выдача не найдена")
        self.loans.remove(pair)
        self.stock[book] += 1
        self.events.append(LoanChanged("returned", reader, book))
