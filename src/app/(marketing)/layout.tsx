export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div data-testid="marketing-layout">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-pink-400/10 px-3 py-1 text-xs font-medium text-pink-300 ring-1 ring-pink-400/30">
        <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
        Layout-и гурӯҳи (marketing)
      </div>
      {children}
    </div>
  );
}
