import os
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Float, Text
from sqlalchemy.orm import declarative_base
from sqlalchemy.orm import sessionmaker
from pydantic import BaseModel, ConfigDict
from typing import List, Optional

DATABASE_URL = os.getenv("DATABASE_URL", "mysql+mysqlconnector://user:password@db:3306/bookstore")

app = FastAPI()

# CORS setup
origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Database models
class Book(Base):
    __tablename__ = 'books'
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), index=True)  
    author = Column(String(255), index=True) 
    price = Column(Float)
    description = Column(Text, nullable=True)
    image_url = Column(String(255), nullable=True)  
    genre = Column(String(100), nullable=True)  

class BookCreate(BaseModel):
    title: str
    author: str
    price: float
    description: Optional[str] = None
    image_url: Optional[str] = None
    genre: Optional[str] = None

class BookRead(BaseModel):
    id: int
    title: str
    author: str
    price: float
    description: Optional[str] = None
    image_url: Optional[str] = None
    genre: Optional[str] = None 

    model_config = ConfigDict(from_attributes=True)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/books/", response_model=BookRead)
def create_book(book: BookCreate, db: SessionLocal = Depends(get_db)):
    """Create a new book."""
    db_book = Book(**book.model_dump())
    db.add(db_book)
    db.commit()
    db.refresh(db_book)
    return db_book

@app.get("/books/", response_model=List[BookRead])
def list_books(db: SessionLocal = Depends(get_db)):
    return db.query(Book).all()

@app.get("/books/{book_id}", response_model=BookRead)
def get_book(book_id: int, db: SessionLocal = Depends(get_db)):
    """Retrieve a book by its ID."""
    db_book = db.query(Book).filter(Book.id == book_id).first()
    if db_book is None:
        raise HTTPException(status_code=404, detail="Book not found")
    return db_book

@app.get("/books/search/{book_name}", response_model=List[BookRead])
def search_books(book_name: str, db: SessionLocal = Depends(get_db)):
    """Search for books by name."""
    db_books = db.query(Book).filter(Book.title.ilike(f"%{book_name}%")).all()
    if not db_books:
        raise HTTPException(status_code=404, detail="No books found with that name")
    return db_books

@app.put("/books/{book_id}", response_model=BookRead)
def update_book(book_id: int, book: BookCreate, db: SessionLocal = Depends(get_db)):
    """Update a book by its ID."""
    db_book = db.query(Book).filter(Book.id == book_id).first()
    if db_book is None:
        raise HTTPException(status_code=404, detail="Book not found")
    for key, value in book.model_dump().items():
        setattr(db_book, key, value)
    db.commit()
    db.refresh(db_book)
    return db_book

@app.delete("/books/{book_id}", response_model=BookRead)
def delete_book(book_id: int, db: SessionLocal = Depends(get_db)):
    """Delete a book by its ID."""
    db_book = db.query(Book).filter(Book.id == book_id).first()
    if db_book is None:
        raise HTTPException(status_code=404, detail="Book not found")
    db.delete(db_book)
    db.commit()
    return db_book
