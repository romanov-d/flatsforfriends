import TopBar from "@/components/TopBar";
import { cities } from "@/lib/data";
import Link from "next/link";
import { MagnifyingGlass, Check, Plus } from "@phosphor-icons/react/dist/ssr";
import CityAvatar from "@/components/CityAvatar";

export default function CitiesPage() {
  return (
    <div className="pb-10 bg-ton-gray-50 min-h-screen">
      <TopBar title="Выбор города" back="/" />
      <div className="bg-ton-white px-4 py-3 border-b border-ton-gray-100">
        <div className="bg-ton-gray-50 rounded-2xl px-4 h-11 flex items-center gap-2">
          <MagnifyingGlass size={16} weight="bold" className="text-ton-gray-400" />
          <input
            placeholder="Найти город"
            className="flex-1 bg-transparent outline-none text-[14px] placeholder:text-ton-gray-400"
          />
        </div>
      </div>

      <div className="px-3 pt-3">
        <div className="bg-ton-white rounded-2xl overflow-hidden">
          {cities.map((c, i) => (
            <Link
              key={c.id}
              href="/"
              className="flex items-center gap-3 px-4 py-3.5 border-b border-ton-gray-100 last:border-b-0 active:bg-ton-gray-50"
            >
              {c.logo ? (
                <CityAvatar city={c} size={40} />
              ) : (
                <div className="w-10 h-10 rounded-full bg-ton-blue-soft flex items-center justify-center text-xl">
                  {c.emoji}
                </div>
              )}
              <div className="flex-1">
                <div className="text-[15px] font-semibold">{c.name}</div>
                <div className="text-[12px] text-ton-gray-500">
                  {c.listings > 0
                    ? `${c.listings.toLocaleString("ru-RU")} объявлений`
                    : "Скоро"}
                </div>
              </div>
              {i === 0 && <Check size={20} weight="bold" className="text-ton-blue" />}
            </Link>
          ))}
        </div>

        <button className="mt-4 w-full h-12 bg-ton-white text-ton-blue rounded-2xl font-semibold border border-ton-gray-200 flex items-center justify-center gap-2 active:bg-ton-gray-50">
          <Plus size={18} weight="bold" />
          Предложить новый город
        </button>
      </div>
    </div>
  );
}
