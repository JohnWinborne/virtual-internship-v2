import Link from "next/link";
import { notFound } from "next/navigation";
import { FaRegStar } from "react-icons/fa";
import {
  FiBookOpen,
  FiBookmark,
  FiClock,
  FiKey,
  FiMic,
} from "react-icons/fi";
import BookDuration from "@/app/components/books/BookDuration";
import DashboardShell from "@/app/components/dashboard/DashboardShell";
import { getBookById } from "@/app/lib/books";

export const dynamic = "force-dynamic";

export default async function BookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = await getBookById(id);

  if (!book) {
    notFound();
  }

  return (
    <DashboardShell>
      <article className="book-detail">
        <section className="book-detail__hero">
          <div className="book-detail__cover-wrap">
            <div className="book-detail__cover-bg" aria-hidden="true"></div>
            <img
              className="book-detail__cover"
              src={book.imageLink}
              alt={book.title}
            />
          </div>

          <div className="book-detail__content">
            <h1>{book.title}</h1>
            <p className="book-detail__author">{book.author}</p>
            <p className="book-detail__subtitle">{book.subTitle}</p>

            <div className="book-detail__meta">
              <span>
                <FaRegStar aria-hidden="true" />
                <b>{book.averageRating}</b> ({book.totalRating} ratings)
              </span>
              <span>
                <FiClock aria-hidden="true" />
                <BookDuration audioLink={book.audioLink} />
              </span>
              <span>
                <FiMic aria-hidden="true" />
                {book.type}
              </span>
              <span>
                <FiKey aria-hidden="true" />
                {book.keyIdeas} Key ideas
              </span>
            </div>

            <div className="book-detail__actions">
              <Link href={`/book/${book.id}/read`} className="book-detail__btn">
                <FiBookOpen aria-hidden="true" />
                Read
              </Link>
              <Link
                href={`/book/${book.id}/listen`}
                className="book-detail__btn"
              >
                <FiMic aria-hidden="true" />
                Listen
              </Link>
            </div>

            <button type="button" className="book-detail__library">
              <FiBookmark aria-hidden="true" />
              Add title to My Library
            </button>
          </div>
        </section>

        <section className="book-detail__section">
          <h2>What&apos;s it about?</h2>
          <div className="book-detail__tags">
            {book.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <p>{book.bookDescription}</p>
        </section>

        <section className="book-detail__section">
          <h2>About the author</h2>
          <p>{book.authorDescription}</p>
        </section>
      </article>
    </DashboardShell>
  );
}
