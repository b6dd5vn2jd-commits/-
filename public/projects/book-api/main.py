from pathlib import Path
import sqlite3
from typing import Annotated
from fastapi import APIRouter, Depends, FastAPI, Query, Request, Response
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field

from data import Repository, initialize
from service import BookService, Conflict, InvalidBook, NotFound

class BookIn(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")
    title: str = Field(min_length=1, max_length=120)
    pages: int = Field(strict=True, gt=0)

class BookPatch(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")
    title: str | None = Field(default=None, min_length=1, max_length=120)
    pages: int | None = Field(default=None, strict=True, gt=0)

class BookOut(BaseModel):
    id: int
    title: str
    pages: int

def create_app(path: Path):
    initialize(path)
    app = FastAPI(title="PyLearn Book API", version="1.0")
    router = APIRouter(prefix="/books", tags=["books"])

    def get_service():
        db = sqlite3.connect(path, check_same_thread=False)
        db.row_factory = sqlite3.Row
        try:
            yield BookService(Repository(db))
        finally:
            db.close()

    Service = Annotated[BookService, Depends(get_service)]

    @app.exception_handler(NotFound)
    async def missing(request: Request, exc: NotFound):
        return JSONResponse(status_code=404, content={"detail": "Book not found"})

    @app.exception_handler(Conflict)
    async def conflict(request: Request, exc: Conflict):
        return JSONResponse(status_code=409, content={"detail": "Title already exists"})

    @app.exception_handler(InvalidBook)
    async def invalid(request: Request, exc: InvalidBook):
        return JSONResponse(status_code=422, content={"detail": "Invalid book"})

    @app.get("/health")
    def health():
        return {"status": "ok"}

    @router.get("", response_model=list[BookOut])
    def list_books(service: Service, offset: int = Query(0, ge=0),
                   limit: int = Query(20, ge=1, le=100), q: str = Query("", max_length=120)):
        return service.list(offset, limit, q)

    @router.post("", response_model=BookOut, status_code=201)
    def create_book(book: BookIn, service: Service):
        return service.add(book.title, book.pages)

    @router.get("/{book_id}", response_model=BookOut)
    def get_book(book_id: int, service: Service):
        return service.get(book_id)

    @router.patch("/{book_id}", response_model=BookOut)
    def update_book(book_id: int, changes: BookPatch, service: Service):
        return service.patch(book_id, changes.model_dump(exclude_unset=True))

    @router.delete("/{book_id}", status_code=204)
    def delete_book(book_id: int, service: Service):
        service.delete(book_id)
        return Response(status_code=204)

    app.include_router(router)
    return app

def app_factory():
    return create_app(Path("books.sqlite3"))
