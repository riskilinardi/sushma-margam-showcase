import { Book, type BookPage } from "@/components/book/Book";
import { CoverPage } from "@/components/book/pages/CoverPage";
import { ItemPage } from "@/components/book/pages/ItemPage";
import { LyricsPage } from "@/components/book/pages/LyricsPage";
import { Petals } from "@/components/book/pages/Petals";
import { ProgrammePage } from "@/components/book/pages/ProgrammePage";
import { TeachersPage } from "@/components/book/pages/TeachersPage";
import { ThanksPage } from "@/components/book/pages/ThanksPage";
import { WishesPage } from "@/components/book/pages/WishesPage";
import { programme } from "@/content/programme";

// The public copy of the book. Her story and her thank-yous were written for
// the guests on the night, and aren't part of it.
const pages: BookPage[] = [
  { name: "Cover", content: <CoverPage />, fill: true },
  { name: "Wishes", content: <WishesPage />, fill: true },
  { name: "Her Teachers", content: <TeachersPage /> },
  { name: "Programme", content: <ProgrammePage /> },
  ...programme.map((item, index) => ({
    name: item.name,
    content: <ItemPage item={item} number={index + 1} />,
    fill: true,
    dark: true,
    under: "Programme",
  })),
  { name: "Lyrics", content: <LyricsPage />, fill: true },
  { name: "Thank You", content: <ThanksPage />, over: <Petals /> },
];

export default function Home() {
  return (
    <Book
      pages={pages}
      moments={{
        "Cover>Wishes": "ring",
        // The pleated fan of her costume opens onto the line of her teachers.
        "Wishes>Her Teachers": "fan",
      }}
    />
  );
}
