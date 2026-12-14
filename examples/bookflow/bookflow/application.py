from collections.abc import Callable
from .domain import LoanChanged
from .ports import UnitOfWork


def change_loan(uow: UnitOfWork, reader: str, book: str, *, returning=False,
                publish: Callable[[LoanChanged], None] = lambda event: None) -> None:
    with uow:
        library = uow.repository.get()
        # Events are transient. Only events raised in this transaction are sent.
        library.events.clear()
        if returning:
            library.return_book(reader, book)
        else:
            library.borrow(reader, book)
        events = list(library.events)
        library.events.clear()
        uow.repository.save(library)
        uow.commit()
    # The transaction is committed before external side effects.
    for event in events:
        publish(event)


def available_books(uow: UnitOfWork) -> dict[str, int]:
    with uow:
        library = uow.repository.get()
        return {book: count for book, count in sorted(library.stock.items()) if count > 0}
