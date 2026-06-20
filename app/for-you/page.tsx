import BookSection from "@/app/components/books/BookSection";
import SelectedBook from "@/app/components/books/SelectedBook";
import DashboardShell from "@/app/components/dashboard/DashboardShell";
import { getForYouBooks } from "@/app/lib/books";

export const dynamic = "force-dynamic";

export default async function ForYouPage() {
  const { selected, recommended, suggested } = await getForYouBooks();

  return (
    <DashboardShell>
      <div className="for-you">
        <SelectedBook book={selected} />

        <BookSection
          title="Recommended For You"
          subtitle="We think you'll like these"
          books={recommended}
        />

        <BookSection
          title="Suggested Books"
          subtitle="Browse those books"
          books={suggested}
        />
      </div>
    </DashboardShell>
  );
}
