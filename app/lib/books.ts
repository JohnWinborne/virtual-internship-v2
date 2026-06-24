export type Book = {
  id: string;
  author: string;
  title: string;
  subTitle: string;
  imageLink: string;
  audioLink: string;
  totalRating: number;
  averageRating: number;
  keyIdeas: number;
  type: string;
  status: "selected" | "recommended" | "suggested" | string;
  subscriptionRequired: boolean;
  summary: string;
  tags: string[];
  bookDescription: string;
  authorDescription: string;
};

type BookStatus = "selected" | "recommended" | "suggested";

const BOOKS_API =
  "https://us-central1-summaristt.cloudfunctions.net/getBooks";
const BOOK_API =
  "https://us-central1-summaristt.cloudfunctions.net/getBook";

function asBookArray(data: Book | Book[] | null): Book[] {
  if (!data) return [];
  return Array.isArray(data) ? data : [data];
}

export async function getBooksByStatus(status: BookStatus): Promise<Book[]> {
  try {
    const response = await fetch(`${BOOKS_API}?status=${status}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const data = (await response.json()) as Book | Book[] | null;
    return asBookArray(data);
  } catch {
    return [];
  }
}

export async function getForYouBooks() {
  const [selected, recommended, suggested] = await Promise.all([
    getBooksByStatus("selected"),
    getBooksByStatus("recommended"),
    getBooksByStatus("suggested"),
  ]);

  return {
    selected: selected[0] ?? null,
    recommended,
    suggested,
  };
}

export async function getBookById(id: string): Promise<Book | null> {
  try {
    const response = await fetch(`${BOOK_API}?id=${id}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as Book;
  } catch {
    return null;
  }
}
