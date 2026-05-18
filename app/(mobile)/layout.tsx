export default function MobileLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-md min-h-screen bg-ton-white shadow-2xl relative overflow-hidden">
      {children}
    </div>
  );
}
