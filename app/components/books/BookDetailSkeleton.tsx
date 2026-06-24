export default function BookDetailSkeleton() {
  return (
    <div className="book-detail book-detail--skeleton" aria-hidden="true">
      <div className="skeleton book-detail-skeleton__cover"></div>

      <div className="book-detail-skeleton__body">
        <div className="skeleton book-detail-skeleton__line book-detail-skeleton__line--title"></div>
        <div className="skeleton book-detail-skeleton__line book-detail-skeleton__line--author"></div>
        <div className="skeleton book-detail-skeleton__line book-detail-skeleton__line--subtitle"></div>

        <div className="book-detail-skeleton__meta">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="skeleton book-detail-skeleton__meta-item"
            ></div>
          ))}
        </div>

        <div className="book-detail-skeleton__actions">
          <div className="skeleton book-detail-skeleton__button"></div>
          <div className="skeleton book-detail-skeleton__button"></div>
        </div>

        <div className="skeleton book-detail-skeleton__library"></div>
      </div>

      <div className="book-detail-skeleton__section">
        <div className="skeleton book-detail-skeleton__heading"></div>
        <div className="book-detail-skeleton__tags">
          <div className="skeleton book-detail-skeleton__tag"></div>
          <div className="skeleton book-detail-skeleton__tag book-detail-skeleton__tag--wide"></div>
        </div>
        <div className="skeleton book-detail-skeleton__paragraph"></div>
        <div className="skeleton book-detail-skeleton__paragraph book-detail-skeleton__paragraph--wide"></div>
        <div className="skeleton book-detail-skeleton__paragraph book-detail-skeleton__paragraph--short"></div>
      </div>

      <div className="book-detail-skeleton__section">
        <div className="skeleton book-detail-skeleton__heading"></div>
        <div className="skeleton book-detail-skeleton__paragraph book-detail-skeleton__paragraph--wide"></div>
        <div className="skeleton book-detail-skeleton__paragraph"></div>
        <div className="skeleton book-detail-skeleton__paragraph book-detail-skeleton__paragraph--medium"></div>
      </div>
    </div>
  );
}
