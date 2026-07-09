// default.tsx барои слоти `children`. Ҳангоми боркунии пурраи саҳифа (масалан
// refresh дар /dashboard/settings), агар `children` ба URL мувофиқ набошад, ин
// fallback render мешавад — то хато ба вуҷуд наояд.
export default function Default() {
  return (
    <div data-testid="dashboard-default" className="text-sm text-zinc-500">
      Мундариҷаи асосии дашборд (default).
    </div>
  );
}
