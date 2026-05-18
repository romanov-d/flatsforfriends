"use client";
import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";
import { listings } from "@/lib/data";
import {
  CaretLeft,
  SlidersHorizontal,
  Plus,
  Minus,
  Crosshair,
  StackSimple,
  MapPin,
  X,
  Heart,
} from "@phosphor-icons/react/dist/ssr";

const pins = listings.map((l, i) => ({
  listing: l,
  x: 18 + (i * 17) % 70,
  y: 22 + (i * 23) % 60,
}));

export default function MapPage() {
  const [selected, setSelected] = useState<string | null>(pins[0].listing.id);
  const sel = pins.find((p) => p.listing.id === selected);

  return (
    <div className="relative h-screen overflow-hidden bg-ton-gray-50">
      {/* Map */}
      <div className="absolute inset-0 map-mock">
        {/* roads / blobs */}
        <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,30 Q30,28 50,40 T100,55" stroke="#A8C3D5" strokeWidth="0.6" fill="none" />
          <path d="M10,80 Q35,75 55,68 T95,50" stroke="#A8C3D5" strokeWidth="0.6" fill="none" />
          <path d="M40,5 Q42,30 35,55 T50,95" stroke="#A8C3D5" strokeWidth="0.6" fill="none" />
        </svg>

        {pins.map((p) => {
          const active = p.listing.id === selected;
          return (
            <button
              key={p.listing.id}
              onClick={() => setSelected(p.listing.id)}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-full"
            >
              <div
                className={`relative px-2.5 py-1 rounded-full font-mono font-bold text-[12px] shadow-lg whitespace-nowrap transition-all ${
                  active
                    ? "bg-ton-black text-white scale-110"
                    : "bg-ton-white text-ton-black border border-ton-gray-200"
                }`}
              >
                {Math.round(p.listing.price / 1000)}K ₽
                <div
                  className={`absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 rotate-45 ${
                    active ? "bg-ton-black" : "bg-ton-white border-r border-b border-ton-gray-200"
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-30 p-3 flex items-center gap-2">
        <Link
          href="/"
          className="w-10 h-10 rounded-full bg-ton-white shadow-md flex items-center justify-center"
        >
          <CaretLeft size={20} weight="bold" />
        </Link>
        <div className="flex-1 bg-ton-white rounded-full shadow-md px-4 h-10 flex items-center gap-2">
          <MapPin size={16} weight="fill" className="text-ton-blue" />
          <span className="text-[14px] font-medium">Москва</span>
          <span className="ml-auto text-[12px] text-ton-gray-400">
            {pins.length} объектов
          </span>
        </div>
        <button className="w-10 h-10 rounded-full bg-ton-blue shadow-md flex items-center justify-center text-white">
          <SlidersHorizontal size={18} weight="bold" />
        </button>
      </div>

      {/* Filter chips below top bar */}
      <div className="absolute top-16 left-0 right-0 z-30 px-3 flex gap-2 overflow-x-auto no-scrollbar">
        {["Цена: до 80 000", "1-комн", "С животными", "До 10 мин до метро"].map((c) => (
          <button
            key={c}
            className="whitespace-nowrap px-3.5 py-1.5 rounded-full text-[12px] font-medium bg-ton-white shadow-md text-ton-gray-700 border border-ton-gray-100"
          >
            {c}
            <X size={12} weight="bold" className="inline ml-1.5 -mt-0.5" />
          </button>
        ))}
      </div>

      {/* Map controls */}
      <div className="absolute right-3 bottom-72 z-30 flex flex-col gap-2">
        <div className="bg-ton-white rounded-2xl shadow-md flex flex-col overflow-hidden">
          <button className="w-10 h-10 flex items-center justify-center border-b border-ton-gray-100">
            <Plus size={18} weight="bold" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center">
            <Minus size={18} weight="bold" />
          </button>
        </div>
        <button className="w-10 h-10 rounded-2xl bg-ton-white shadow-md flex items-center justify-center">
          <StackSimple size={18} weight="regular" />
        </button>
        <button className="w-10 h-10 rounded-2xl bg-ton-white shadow-md flex items-center justify-center">
          <Crosshair size={18} weight="regular" />
        </button>
      </div>

      {/* Bottom sheet with selected listing */}
      {sel && (
        <div className="absolute bottom-16 left-0 right-0 z-30 px-3 pb-3 max-w-md mx-auto">
          <Link
            href={`/listing/${sel.listing.id}`}
            className="bg-ton-white rounded-3xl shadow-xl overflow-hidden flex active:scale-[0.99] transition"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sel.listing.photos[0]}
              alt=""
              className="w-28 h-28 object-cover flex-shrink-0"
            />
            <div className="flex-1 p-3 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <div className="font-bold text-[17px] font-mono">
                  {sel.listing.price.toLocaleString("ru-RU")} ₽
                </div>
                <button onClick={(e) => e.preventDefault()} className="p-1 -m-1">
                  <Heart size={18} weight="regular" className="text-ton-gray-400" />
                </button>
              </div>
              <div className="text-[13px] font-semibold mt-0.5 truncate">{sel.listing.title}</div>
              <div className="text-[12px] text-ton-gray-500 truncate flex items-center gap-1 mt-1">
                <MapPin size={12} weight="fill" className="text-ton-blue" />
                м. {sel.listing.metro}
              </div>
              <div className="text-[11px] text-ton-gray-500 mt-1">
                {sel.listing.area} м² · этаж {sel.listing.floor} · {sel.listing.type}
              </div>
            </div>
          </Link>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
