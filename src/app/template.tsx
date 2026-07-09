// template.tsx — ба layout монанд аст, вале дар ҲАР навигатсия аз нав месозад
// (remount) ва калиди беназир мегирад. Барои reset кардани ҳолати компонентҳо ё
// аз нав иҷро кардани useEffect муфид аст. Дар инҷо танҳо як анимацияи фейд-ин
// илова мекунем, то ҳар гузариши саҳифа ҳамвор ба назар расад.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div key={Math.random()} className="animate-[fadeIn_0.4s_ease-out]">
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
      {children}
    </div>
  );
}
