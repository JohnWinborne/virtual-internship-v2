import ForYouSkeleton from "@/app/components/books/ForYouSkeleton";
import DashboardShell from "@/app/components/dashboard/DashboardShell";

export default function Loading() {
  return (
    <DashboardShell>
      <ForYouSkeleton />
    </DashboardShell>
  );
}
