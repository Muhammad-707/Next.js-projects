import Link from "next/link";
import { Note } from "@/components/ui";

// URL: /feed. Клик кардани расм модалро мекушояд (навигатсияи нарм), вале кушодани
// мустақими /feed/photo/1 саҳифаи пурраро нишон медиҳад.
const photos = ["1", "2", "3", "4"];
const colors = ["from-sky-500", "from-fuchsia-500", "from-emerald-500", "from-amber-500"];

export default function Feed() {
  return (
    <div data-testid="feed">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {photos.map((id, i) => (
          <Link key={id} href={`/feed/photo/${id}`} className="group">
            <div
              className={`flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br ${colors[i]} to-black/40 text-2xl font-bold text-white/90 transition group-hover:scale-[1.03]`}
            >
              #{id}
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-6">
        <Note>
          Расмро клик кунед → модал кушода мешавад (URL иваз мешавад, вале лента
          дар паси модал мемонад). Саҳифаро refresh кунед → саҳифаи пурраи расм.
        </Note>
      </div>
    </div>
  );
}
