import BookDetailSkeleton from "@/app/components/books/BookDetailSkeleton";
import DashboardShell from "@/app/components/dashboard/DashboardShell";

export default function Loading() {
  return (
    <DashboardShell>
      <BookDetailSkeleton />
    </DashboardShell>
  );
}
