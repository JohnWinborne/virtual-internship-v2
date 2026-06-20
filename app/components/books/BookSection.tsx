import type { Book } from "@/app/lib/books";
import BookCard from "./BookCard";

export default function BookSection({
  title,
  subtitle,
  books,
}: {
  title: string;
  subtitle: string;
  books: Book[];
}) {
  return (
    <section className="book-section">
      <div className="book-section__header">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      {books.length > 0 ? (
        <div className="book-section__grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <p className="book-section__empty">No books available right now.</p>
      )}
    </section>
  );
}
