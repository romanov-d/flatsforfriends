"use client";
import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import ListingCard from "@/components/ListingCard";
import CityAvatar from "@/components/CityAvatar";
import Link from "next/link";
import { listings, cities } from "@/lib/data";
import {
  MagnifyingGlass,
  CaretDown,
  PushPin,
  X,
  Plus,
  Check,
} from "@phosphor-icons/react/dist/ssr";

export default function Home() {
  const [cityId, setCityId] = useState("msk");
  const [open, setOpen] = useState(false);
  const [pinClosed, setPinClosed] = useState(false);
  const city = cities.find((c) => c.id === cityId)!;

  return (
    <div className="pb-24 bg-ton-gray-50 min-h-screen">
      <header className="sticky top-0 z-40 bg-ton-white border-b border-ton-gray-100">
        <div className="flex items-center h-16 px-4 gap-3">
          <CityAvatar city={city} size={44} />
          <button
            onClick={() => setOpen(true)}
            className="flex-1 min-w-0 text-left flex items-center gap-1"
          >
            <div className="min-w-0">
              <div className="font-semibold text-[16px] truncate flex items-center gap-1">
                FFF {city.name}
                <CaretDown size={14} weight="bold" className="text-ton-gray-400" />
              </div>
              <div className="text-xs text-ton-gray-500">
                {city.listings.toLocaleString("ru-RU")} подписчиков
              </div>
            </div>
          </button>
          <Link
            href="/search"
            className="w-10 h-10 rounded-full bg-ton-gray-50 flex items-center justify-center text-ton-black"
          >
            <MagnifyingGlass size={18} weight="bold" />
          </Link>
        </div>
      </header>

      {!pinClosed && (
        <div className="bg-ton-blue-soft border-l-[3px] border-ton-blue px-4 py-3 flex items-start gap-3">
          <PushPin size={16} weight="fill" className="text-ton-blue mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-ton-blue-dark text-[11px] font-semibold uppercase tracking-wide">
              Закреплено
            </div>
            <div className="text-[13px] text-ton-black mt-0.5">
              Чтобы разместить объявление, напишите{" "}
              <span className="text-ton-blue font-semibold">@manager_lizi</span>
            </div>
          </div>
          <button onClick={() => setPinClosed(true)} className="text-ton-gray-400 p-1">
            <X size={16} weight="bold" />
          </button>
        </div>
      )}

      <div className="px-3 py-3 flex gap-2 overflow-x-auto no-scrollbar bg-ton-white border-b border-ton-gray-100">
        {["Все", "Комнаты", "Студии", "1-комн", "2-комн", "До 40 000", "С животными", "Для семьи"].map(
          (c, i) => (
            <button
              key={c}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-[13px] font-medium border ${
                i === 0
                  ? "bg-ton-black text-white border-ton-black"
                  : "bg-ton-white text-ton-gray-600 border-ton-gray-200"
              }`}
            >
              {c}
            </button>
          ),
        )}
      </div>

      <div className="px-3 pt-3">
        {listings.map((l) => (
          <ListingCard key={l.id} listing={l} />
        ))}
      </div>

      <Link
        href="/new"
        className="fixed bottom-24 right-[max(1.25rem,calc(50%-13rem+1.25rem))] w-14 h-14 bg-ton-blue rounded-full flex items-center justify-center text-white shadow-xl shadow-ton-blue/40 z-40 active:scale-95 transition"
      >
        <Plus size={28} weight="bold" />
      </Link>

      <BottomNav />

      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-[60] flex items-end max-w-md mx-auto"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-ton-white rounded-t-3xl w-full p-4 pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-ton-gray-200 rounded-full mx-auto mb-4" />
            <div className="font-semibold text-lg mb-3">Выберите канал</div>
            <div className="space-y-1">
              {cities.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setCityId(c.id);
                    setOpen(false);
                  }}
                  disabled={c.listings === 0}
                  className={`w-full flex items-center gap-3 p-3 rounded-2xl ${
                    cityId === c.id ? "bg-ton-blue-soft" : "hover:bg-ton-gray-50"
                  } ${c.listings === 0 ? "opacity-50" : ""}`}
                >
                  <CityAvatar city={c} size={44} />
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-[15px]">FFF {c.name}</div>
                    <div className="text-xs text-ton-gray-500">
                      {c.listings > 0
                        ? `${c.listings.toLocaleString("ru-RU")} подписчиков`
                        : "Скоро запуск"}
                    </div>
                  </div>
                  {cityId === c.id && (
                    <Check size={20} weight="bold" className="text-ton-blue" />
                  )}
                </button>
              ))}
            </div>
            <Link
              href="/cities"
              className="block mt-3 text-center text-ton-blue font-semibold py-3"
            >
              + Предложить новый город
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
