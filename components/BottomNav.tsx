"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Newspaper,
  MapTrifold,
  ChatCircleDots,
  Heart,
  User,
} from "@phosphor-icons/react/dist/ssr";
import type { ComponentType } from "react";

type IconType = ComponentType<{ size?: number; weight?: "fill" | "regular" | "bold" }>;

const tabs: { href: string; label: string; Icon: IconType; badge?: number }[] = [
  { href: "/", label: "Лента", Icon: Newspaper },
  { href: "/map", label: "Карта", Icon: MapTrifold },
  { href: "/messages", label: "Чаты", Icon: ChatCircleDots, badge: 8 },
  { href: "/favorites", label: "Избранное", Icon: Heart },
  { href: "/profile", label: "Профиль", Icon: User },
];

export default function BottomNav() {
  const path = usePathname();
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-ton-white/95 backdrop-blur border-t border-ton-gray-100 flex justify-around items-center h-16 z-50">
      {tabs.map((t) => {
        const active = path === t.href || (t.href !== "/" && path.startsWith(t.href));
        const Icon = t.Icon;
        return (
          <Link
            key={t.href}
            href={t.href}
            className={`flex flex-col items-center justify-center flex-1 h-full text-[10px] font-medium relative ${
              active ? "text-ton-blue" : "text-ton-gray-400"
            }`}
          >
            <div className="relative">
              <Icon size={24} weight={active ? "fill" : "regular"} />
              {t.badge ? (
                <span className="absolute -top-1.5 -right-3 bg-ton-blue text-white text-[9px] rounded-full px-1.5 min-w-[16px] h-[16px] flex items-center justify-center font-semibold">
                  {t.badge}
                </span>
              ) : null}
            </div>
            <span className="mt-1">{t.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
