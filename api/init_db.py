from sqlalchemy.orm import Session
from main import engine, SessionLocal, Base
from populate_db_real_books import populate_db  # Import the populate_db function

def main():
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()

    try:
        populate_db(db)
        print("Database initialized and populated with real book data.")
    finally:
        db.close()

if __name__ == "__main__":
    main()
