# Senior SDET Technical Task

Welcome to Our Book Store! In this task, you will be working on a web application that allows users to search for books, view book details, and complete orders. The application consists of a fullstack application which can be started with the commands further below. 

## User Stories (Acceptance Criteria)

As a candidate, your API and E2E tests should be based on the following user stories:

1. **As a visitor, I want to view a list of books so that I can browse what’s available.**
   - I can see a homepage with a list of books, each showing at least the title, author, and price.
   - If there are no books, I see a message indicating the list is empty.

2. **As a visitor, I want to search for books by title so that I can quickly find what I’m looking for.**
   - I can enter a search term and see a list of books whose titles match my query.
   - If no books match, I see a clear “No books found” message.

3. **As a visitor, I want to view details for a specific book so that I can learn more before buying.**
   - I can click on a book from the list or search results and see its details (title, author, price, description, genre, image).
   - If I try to view a book that does not exist, I see a “Book not found” message.

4. **As a visitor, I want to add a book to my basket so that I can purchase it later.**
   - I can add a book to my basket from the book details page.
   - I receive feedback that the book was added.

5. **As a visitor, I want to view and manage my basket so that I can review or remove items before checkout.**
   - I can view all books in my basket.
   - I can remove books from my basket.

6. **As a visitor, I want to checkout and place an order so that I can complete my purchase.**
   - I can proceed to checkout from my basket.
   - I can enter required checkout information and submit my order.
   - If I enter invalid information, I see clear error messages.
   - On successful order, I see a confirmation message.

7. **As a user, I want the application to be reliable and user-friendly.**
   - The application loads without errors.
   - All actions provide clear feedback (success or error).
   - The UI is responsive and accessible.

---

**Based on these user stories, you should:**
- Write API integration tests (pytest) to verify the backend logic for these flows.
- Write E2E tests (Cypress) to verify the end-to-end user experience for these flows.

## Getting Started
To get started, please follow the instructions below to set up the project on your local machine.

### Prerequisites
- [Docker Desktop](https://www.docker.com/get-started/)
- Node.js (Version 18.17.0 and above)
- Yarn

### Setup Instructions
1. Clone this repository
2. Open Docker Desktop
3. In your terminal, start the backend server by running:
    ```sh
    docker-compose down -v && docker-compose build --no-cache
    docker-compose up
    ```
4. Seed the database by running in a separate terminal window:
    ```sh
    docker-compose exec web python api/init_db.py
    ```
5. Start the frontend by running:
    ``` js
    yarn
    yarn dev
    ```

**You should now be able to access the running application on [localhost:3000](localhost:3000).**

## Running Tests

### Unit Tests (Python)

From the project root, run:

```sh
pytest api/tests/unit/
```

### Integration Tests (Python)

**Using Docker Compose:**

1. Make sure your database is initialized and seeded:
2. Run the tests inside the web container:
   ```sh
   docker-compose exec web bash
   export DATABASE_URL="mysql+mysqlconnector://user:password@db:3306/bookstore"
   pytest api/tests/integration/
   ```

### E2E Tests (Cypress)

1. Start the frontend:
   ```sh
   yarn dev
   ```
2. In another terminal, open Cypress:
   ```sh
   yarn cy:open
   ```
   Or run headless:
   ```sh
   yarn cy:run
   ```


