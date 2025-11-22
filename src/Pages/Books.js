import BookCard from "../components/BookCard";
import "../assets/Books.css";

export default function Books() {
  const books = [
    {
      id: 1,
      name: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      price: 12.99,
      image: "https://assets.lulu.com/cover_thumbs/8/d/8dzdnj-front-shortedge-384.jpg",
      genre: "Classic"
    },
    {
      id: 2,
      name: "To Kill a Mockingbird",
      author: "Harper Lee",
      price: 14.50,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXiikEWSHII09AZvH-8RJAFgIbiuH1RjT6Ig&s",
      genre: "Fiction"
    },
    {
      id: 3,
      name: "1984",
      author: "George Orwell",
      price: 10.99,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcUyUxOyVYke28l-GAMTx9bRqJTkrCE-fzYQ&s",
      genre: "Dystopian"
    },
    {
      id: 4,
      name: "Pride and Prejudice",
      author: "Jane Austen",
      price: 9.99,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUKqDMRHeygT485g4rZxw735snLqdX6zcTQQ&s",
      genre: "Romance"
    },
    {
      id: 5,
      name: "The Hobbit",
      author: "J.R.R. Tolkien",
      price: 15.75,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHIzm56W-N4vQhJsDLWcsku0JUjqfaOPYapQ&s",
      genre: "Fantasy"
    },
    {
      id: 6,
      name: "Harry Potter and the Sorcerer's Stone",
      author: "J.K. Rowling",
      price: 18.25,
      image: "https://img1.od-cdn.com/ImageType-400/3450-1/%7B622708F6-78D7-453A-A7C5-3FE6853F3167%7DIMG400.JPG",
      genre: "Fantasy"
    }
  ];

  return (
    <div className="books-container">
      <div className="books-header">
        <h2 className="books-title">Our Book Collection</h2>
        <p className="books-subtitle">Discover literary treasures for every reader</p>
      </div>
      <div className="books-grid">
        {books.map((book) => (
          <BookCard key={book.id} product={book} />
        ))}
      </div>
    </div>
  );
}