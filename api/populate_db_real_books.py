from sqlalchemy.orm import Session
from main import engine, SessionLocal, Book, Base
from faker import Faker

books = [
    {
        "id": 1,
        "title": "To Kill a Mockingbird",
        "author": "Harper Lee",
        "price": 10.99,
        "description": "Harper Lee's 'To Kill a Mockingbird' delves deeply into the complexities of racial and social injustice in the American South during the 1930s. Through the eyes of Scout Finch, a young girl, we witness the profound effects of prejudice on her community and family. Her father, Atticus Finch, a principled lawyer, defends a black man accused of raping a white woman, challenging the entrenched norms of his time. The novel offers a powerful commentary on morality, empathy, and human dignity.",
        "image_url": "https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg",
        "genre": "Fiction"
    },
    {
        "id": 2,
        "title": "The Great Gatsby",
        "author": "F. Scott Fitzgerald",
        "price": 12.99,
        "description": "F. Scott Fitzgerald's 'The Great Gatsby' is a quintessential exploration of the American Dream and the moral decay beneath its glittering surface. Set in the opulent Jazz Age of the 1920s, the novel chronicles the life of Jay Gatsby, a wealthy and enigmatic figure who yearns to reclaim a lost love. Through the eyes of narrator Nick Carraway, Fitzgerald reveals the contrasts between wealth and poverty, reality and illusion, and the elusive nature of true happiness.",
        "image_url": "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg",
        "genre": "Classic"
    },
    {
        "id": 3,
        "title": "Pride and Prejudice",
        "author": "Jane Austen",
        "price": 9.99,
        "description": "Jane Austen's 'Pride and Prejudice' is a timeless romantic novel that scrutinizes the British social class system of the early 19th century. The story centers on Elizabeth Bennet, a sharp-witted young woman whose initial prejudice against the wealthy Mr. Darcy evolves into deep respect and affection. Through their evolving relationship, Austen offers a biting critique of social expectations, gender roles, and the pursuit of love based on genuine connection rather than societal status.",
        "image_url": "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
        "genre": "Romance"
    },
    {
        "id": 4,
        "title": "The Catcher in the Rye",
        "author": "J.D. Salinger",
        "price": 11.99,
        "description": "J.D. Salinger's 'The Catcher in the Rye' follows Holden Caulfield, a disenchanted teenager who has just been expelled from prep school. As he wanders New York City, Holden grapples with his own sense of alienation and a world he perceives as superficial and phony. The novel delves into themes of identity, mental health, and the struggles of growing up, capturing the raw, tumultuous emotions of adolescence with both humor and poignancy.",
        "image_url": "https://covers.openlibrary.org/b/isbn/9780316769488-L.jpg",
        "genre": "Fiction"
    },
    {
        "id": 5,
        "title": "The Hobbit",
        "author": "J.R.R. Tolkien",
        "price": 14.99,
        "description": "J.R.R. Tolkien's 'The Hobbit' is a captivating fantasy adventure that precedes 'The Lord of the Rings.' It tells the story of Bilbo Baggins, an unassuming hobbit who is thrust into an epic quest to reclaim the stolen treasure of the dragon Smaug. Alongside a group of dwarves and the wizard Gandalf, Bilbo encounters trolls, goblins, and elves, discovering courage and resourcefulness he never knew he possessed. The novel introduces readers to Tolkien's richly imaginative world of Middle-earth.",
        "image_url": "https://www.thebookdesigner.com/wp-content/uploads/2023/12/The-Hobbit-Book-Cover-Minimalistic-Mountains.png",
        "genre": "Fantasy"
    },
    {
        "id": 6,
        "title": "Fahrenheit 451",
        "author": "Ray Bradbury",
        "price": 10.99,
        "description": "Ray Bradbury's 'Fahrenheit 451' imagines a future society where books are outlawed, and 'firemen' burn any that are found. Guy Montag, a fireman, begins to question the purpose of his job and the value of the society he's part of, leading him to seek knowledge and rebellion against the oppressive system. Bradbury's novel is a profound commentary on censorship, the power of literature, and the importance of intellectual freedom in the face of conformity.",
        "image_url": "https://covers.openlibrary.org/b/isbn/9781451673319-L.jpg",
        "genre": "Dystopian"
    },
    {
        "id": 7,
        "title": "Brave New World",
        "author": "Aldous Huxley",
        "price": 12.99,
        "description": "Aldous Huxley's 'Brave New World' presents a dystopian vision of a future where technological advancements and societal conditioning have created a superficially perfect but deeply oppressive world. In this society, human emotions and individuality are suppressed in favor of communal happiness and stability. The novel critiques the loss of personal freedom, the dehumanizing effects of consumerism, and the cost of achieving societal equilibrium through technological means.",
        "image_url": "https://covers.openlibrary.org/b/isbn/9780060850524-L.jpg",
        "genre": "Dystopian"
    },
    {
        "id": 8,
        "title": "The Chronicles of Narnia",
        "author": "C.S. Lewis",
        "price": 20.99,
        "description": "C.S. Lewis's 'The Chronicles of Narnia' is a beloved series of fantasy novels that transport readers to the magical land of Narnia. The series begins with 'The Lion, the Witch, and the Wardrobe,' where four siblings discover a world under the spell of an evil White Witch and join the noble lion Aslan in the fight for freedom and justice. Through allegory and adventure, Lewis weaves themes of bravery, redemption, and the triumph of good over evil.",
        "image_url": "https://covers.openlibrary.org/b/isbn/9780066238500-L.jpg",
        "genre": "Fantasy"
    },
    {
        "id": 9,
        "title": "1984",
        "author": "George Orwell",
        "price": 8.99,
        "description": "George Orwell's '1984' presents a chilling vision of a dystopian future where totalitarian control is absolute, and individual freedom is nonexistent. Set in a world dominated by Big Brother and constant surveillance, the story follows Winston Smith as he navigates a reality where truth is manipulated and dissent is ruthlessly suppressed. The novel explores themes of totalitarianism, censorship, and the fragility of personal autonomy in the face of oppressive regimes.",
        "image_url": "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
        "genre": "Dystopian"
    },
    {
        "id": 10,
        "title": "The Lord of the Rings",
        "author": "J.R.R. Tolkien",
        "price": 25.99,
        "description": "J.R.R. Tolkien's 'The Lord of the Rings' is a monumental epic fantasy that explores the struggle between good and evil in the richly detailed world of Middle-earth. The story follows Frodo Baggins, a hobbit entrusted with the dangerous task of destroying a powerful ring that could bring about the rise of the dark lord Sauron. Alongside his companions, Frodo must navigate treacherous landscapes, face deadly enemies, and ultimately confront the ultimate evil in a quest that will determine the fate of Middle-earth.",
        "image_url": "https://covers.openlibrary.org/b/isbn/9780618260584-L.jpg",
        "genre": "Fantasy"
    }
]

def populate_db(db: Session):
    for book in books:
        db.add(Book(**book))
    db.commit()

def main():
    # Create tables
    Base.metadata.create_all(bind=engine)

    # Create a new database session
    db = SessionLocal()

    try:
        populate_db(db)
    finally:
        db.close()

if __name__ == "__main__":
    main()
