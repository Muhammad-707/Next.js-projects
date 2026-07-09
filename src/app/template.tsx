export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div key={Math.random()} className="animate-[fadeIn_0.4s_ease-out]">
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
      {children}
    </div>
  );
}
