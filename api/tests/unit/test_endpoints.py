import pytest
from unittest.mock import MagicMock, patch
from fastapi import HTTPException
from api.main import create_book, list_books, get_book, search_books, update_book, delete_book, BookCreate

@pytest.fixture
def mock_db():
    return MagicMock()

def test_create_book(mock_db):
    book_data = BookCreate(title='T', author='A', price=1.0)
    with patch('api.main.Book') as MockBook:
        mock_instance = MockBook.return_value
        result = create_book(book_data, mock_db)
        mock_db.add.assert_called_once_with(mock_instance)
        mock_db.commit.assert_called_once()
        mock_db.refresh.assert_called_once_with(mock_instance)
        assert result == mock_instance

def test_list_books(mock_db):
    mock_db.query.return_value.all.return_value = ['book1', 'book2']
    result = list_books(mock_db)
    assert result == ['book1', 'book2']

def test_get_book_found(mock_db):
    mock_db.query.return_value.filter.return_value.first.return_value = 'book'
    result = get_book(1, mock_db)
    assert result == 'book'

def test_get_book_not_found(mock_db):
    mock_db.query.return_value.filter.return_value.first.return_value = None
    with pytest.raises(HTTPException) as exc:
        get_book(1, mock_db)
    assert exc.value.status_code == 404

def test_search_books_found(mock_db):
    mock_db.query.return_value.filter.return_value.all.return_value = ['book']
    result = search_books('T', mock_db)
    assert result == ['book']

def test_search_books_not_found(mock_db):
    mock_db.query.return_value.filter.return_value.all.return_value = []
    with pytest.raises(HTTPException) as exc:
        search_books('T', mock_db)
    assert exc.value.status_code == 404

def test_update_book_found(mock_db):
    mock_db.query.return_value.filter.return_value.first.return_value = MagicMock()
    book_data = BookCreate(title='T', author='A', price=1.0)
    result = update_book(1, book_data, mock_db)
    mock_db.commit.assert_called_once()
    mock_db.refresh.assert_called_once()
    assert result is not None

def test_update_book_not_found(mock_db):
    mock_db.query.return_value.filter.return_value.first.return_value = None
    book_data = BookCreate(title='T', author='A', price=1.0)
    with pytest.raises(HTTPException) as exc:
        update_book(1, book_data, mock_db)
    assert exc.value.status_code == 404

def test_delete_book_found(mock_db):
    mock_db.query.return_value.filter.return_value.first.return_value = 'book'
    result = delete_book(1, mock_db)
    mock_db.delete.assert_called_once_with('book')
    mock_db.commit.assert_called_once()
    assert result == 'book'

def test_delete_book_not_found(mock_db):
    mock_db.query.return_value.filter.return_value.first.return_value = None
    with pytest.raises(HTTPException) as exc:
        delete_book(1, mock_db)
    assert exc.value.status_code == 404
