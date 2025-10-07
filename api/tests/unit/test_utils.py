import pytest
from unittest.mock import MagicMock, patch
from api.main import get_db

def test_get_db_yields_and_closes():
    mock_db = MagicMock()
    with patch('api.main.SessionLocal', return_value=mock_db):
        gen = get_db()
        db = next(gen)
        assert db == mock_db
        try:
            next(gen)
        except StopIteration:
            pass
        mock_db.close.assert_called_once()
