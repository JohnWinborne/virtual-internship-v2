import Link from "next/link";
import { FaPlay } from "react-icons/fa";
import type { Book } from "@/app/lib/books";

export default function SelectedBook({ book }: { book: Book | null }) {
  return (
    <section className="selected-book">
      <div className="book-section__header">
        <h1>Selected just for you</h1>
      </div>

      {book ? (
        <Link href={`/book/${book.id}`} className="selected-book__card">
          <p className="selected-book__subtitle">{book.subTitle}</p>

          <div className="selected-book__details-row">
            <figure className="selected-book__image">
              <img src={book.imageLink} alt={book.title} />
            </figure>

            <div className="selected-book__content">
              <h2>{book.title}</h2>
              <p className="selected-book__author">{book.author}</p>

              <span className="selected-book__audio">
                <span className="selected-book__play">
                  <FaPlay aria-hidden="true" />
                </span>
                3 mins 23 secs
              </span>
            </div>
          </div>
        </Link>
      ) : (
        <p className="book-section__empty">No selected book available.</p>
      )}
    </section>
  );
}
