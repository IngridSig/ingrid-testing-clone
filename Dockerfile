FROM python:3.11

WORKDIR /app

COPY requirements.txt /app/

RUN pip install --no-cache-dir -r requirements.txt

COPY . /app

EXPOSE 8000

ENV DATABASE_URL="mysql+mysqlconnector://user:password@db:3306/bookstore"

CMD ["uvicorn", "api.main:app", "--host", "0.0.0.0", "--port", "8000"]
