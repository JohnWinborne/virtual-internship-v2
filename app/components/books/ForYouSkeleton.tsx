function SkeletonCard() {
  return (
    <div className="skeleton-book-card" aria-hidden="true">
      <div className="skeleton skeleton-book-card__cover"></div>
      <div className="skeleton-book-card__body">
        <div className="skeleton skeleton-book-card__line"></div>
        <div className="skeleton skeleton-book-card__line skeleton-book-card__line--wide"></div>
        <div className="skeleton skeleton-book-card__line skeleton-book-card__line--short"></div>
      </div>
    </div>
  );
}

export default function ForYouSkeleton() {
  return (
    <div className="for-you for-you--skeleton">
      <section className="selected-book">
        <div className="book-section__header">
          <h1>Selected just for you</h1>
        </div>

        <div className="skeleton selected-book__loading-panel"></div>
      </section>

      <section className="book-section">
        <div className="book-section__header">
          <h2>Recommended For You</h2>
          <p>We think you&apos;ll like these</p>
        </div>

        <div className="skeleton-book-row">
          {Array.from({ length: 4 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </section>

      <section className="book-section">
        <div className="book-section__header">
          <h2>Suggested Books</h2>
          <p>Browse those books</p>
        </div>

        <div className="skeleton-book-row">
          {Array.from({ length: 4 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
