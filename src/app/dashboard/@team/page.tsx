// Мундариҷаи слоти @team барои URL /dashboard
const team = [
  { name: "Алӣ", role: "Роҳбар" },
  { name: "Валӣ", role: "Дизайнер" },
  { name: "Салӣ", role: "Барномасоз" },
];

export default function TeamSlot() {
  return (
    <ul data-testid="team-slot" className="space-y-2">
      {team.map((m) => (
        <li key={m.name} className="flex items-center justify-between text-sm">
          <span className="text-white">{m.name}</span>
          <span className="text-emerald-300/70">{m.role}</span>
        </li>
      ))}
    </ul>
  );
}
