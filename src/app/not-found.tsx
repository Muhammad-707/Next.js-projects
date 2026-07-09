import { BackLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div data-testid="not-found" className="py-20 text-center">
      <p className="bg-gradient-to-r from-sky-300 to-fuchsia-300 bg-clip-text text-7xl font-bold text-transparent">
        404
      </p>
      <h2 className="mt-4 text-xl font-semibold text-white">Саҳифа ёфт нашуд</h2>
      <p className="mt-2 text-sm text-zinc-400">Манбаи дархостшуда мавҷуд нест.</p>
      <div className="mt-6 flex justify-center">
        <BackLink label="Бозгашт ба Асосӣ" />
      </div>
    </div>
  );
}
