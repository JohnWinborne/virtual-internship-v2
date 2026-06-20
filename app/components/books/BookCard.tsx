import Link from "next/link";
import { FaRegStar } from "react-icons/fa";
import { FiClock } from "react-icons/fi";
import type { Book } from "@/app/lib/books";
import BookDuration from "./BookDuration";

export default function BookCard({ book }: { book: Book }) {
  return (
    <Link href={`/book/${book.id}`} className="book-card">
      <figure className="book-card__image">
        <img src={book.imageLink} alt={book.title} />
        {book.subscriptionRequired && (
          <span className="book-pill">Premium</span>
        )}
      </figure>

      <div className="book-card__body">
        <h3 className="book-card__title">{book.title}</h3>
        <p className="book-card__author">{book.author}</p>
        <p className="book-card__subtitle">{book.subTitle}</p>

        <div className="book-card__details">
          <span>
            <FiClock aria-hidden="true" />
            <BookDuration audioLink={book.audioLink} />
          </span>
          <span>
            <FaRegStar aria-hidden="true" />
            {book.averageRating}
          </span>
        </div>
      </div>
    </Link>
  );
}
