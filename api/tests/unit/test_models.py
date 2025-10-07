import pytest
from api.main import Book, BookCreate, BookRead


def test_book_model_fields():
    book = Book(id=1, title='Test', author='Author', price=10.0, description='desc', image_url='url', genre='genre')
    assert book.id == 1
    assert book.title == 'Test'
    assert book.author == 'Author'
    assert book.price == 10.0
    assert book.description == 'desc'
    assert book.image_url == 'url'
    assert book.genre == 'genre'

def test_book_create_model():
    data = {'title': 'Test', 'author': 'Author', 'price': 10.0, 'description': 'desc', 'image_url': 'url', 'genre': 'genre'}
    book_create = BookCreate(**data)
    for key in data:
        assert getattr(book_create, key) == data[key]

def test_book_read_model():
    data = {'id': 1, 'title': 'Test', 'author': 'Author', 'price': 10.0, 'description': 'desc', 'image_url': 'url', 'genre': 'genre'}
    book_read = BookRead(**data)
    for key in data:
        assert getattr(book_read, key) == data[key]
