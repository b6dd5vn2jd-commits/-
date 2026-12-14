import argparse
from .adapters import SqliteUow
from .application import available_books, change_loan
from .domain import Library

parser = argparse.ArgumentParser(description="BookFlow — учебная библиотека")
parser.add_argument("--db", default="bookflow.db")
commands = parser.add_subparsers(dest="command", required=True)
commands.add_parser("init", help="Создать библиотеку (если её ещё нет)")
commands.add_parser("list", help="Доступные книги")
for name in ("borrow", "return"):
    command = commands.add_parser(name)
    command.add_argument("reader")
    command.add_argument("book")
args = parser.parse_args()
uow = SqliteUow(args.db)
try:
    if args.command == "init":
        with uow:
            try:
                uow.repository.get()
                print("Библиотека уже существует")
            except LookupError:
                uow.repository.save(Library({"python": 2, "architecture": 1}))
                uow.commit()
                print("Библиотека создана")
    elif args.command == "list":
        for book, count in available_books(uow).items():
            print(f"{book}: {count}")
    else:
        change_loan(uow, args.reader, args.book, returning=args.command == "return",
                    publish=lambda e: print(f"{e.kind}: {e.reader} — {e.book}"))
except (ValueError, LookupError) as error:
    parser.exit(1, f"Ошибка: {error}\n")
