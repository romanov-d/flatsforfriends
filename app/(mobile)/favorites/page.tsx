import BottomNav from "@/components/BottomNav";
import TopBar from "@/components/TopBar";
import ListingCard from "@/components/ListingCard";
import { listings } from "@/lib/data";

export default function FavoritesPage() {
  const favs = listings.slice(0, 3);
  return (
    <div className="pb-24 bg-ton-gray-50 min-h-screen">
      <TopBar title="Избранное" subtitle={`${favs.length} объявления`} large />
      <div className="px-3 pt-3">
        <div className="flex gap-2 mb-3">
          {["Все", "Подходящие", "Скрытые"].map((t, i) => (
            <button
              key={t}
              className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium border ${
                i === 0
                  ? "bg-ton-black text-white border-ton-black"
                  : "bg-ton-white text-ton-gray-600 border-ton-gray-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        {favs.map((l) => (
          <ListingCard key={l.id} listing={l} />
        ))}
      </div>
      <BottomNav />
    </div>
  );
}
