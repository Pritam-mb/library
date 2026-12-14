import BookList from "@/components/Booklist";
import BookOverview from "@/components/Bookoverview";

export default function Home() {
  return (
    <div className="space-y-12">
      <BookOverview />
      <BookList />
    </div>
  );
}
