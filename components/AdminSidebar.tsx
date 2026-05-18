"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SquaresFour,
  ClipboardText,
  Buildings,
  Users,
  ChatCircleDots,
  ChartLine,
  Gear,
  SignOut,
  Bell,
} from "@phosphor-icons/react/dist/ssr";
import type { ComponentType } from "react";

type IconType = ComponentType<{ size?: number; weight?: "fill" | "regular" | "bold"; className?: string }>;
type Nav = { href: string; label: string; Icon: IconType; badge?: number };

const main: Nav[] = [
  { href: "/admin", label: "Дашборд", Icon: SquaresFour },
  { href: "/admin/moderation", label: "Модерация", Icon: ClipboardText, badge: 12 },
  { href: "/admin/listings", label: "Объявления", Icon: Buildings },
  { href: "/admin/users", label: "Пользователи", Icon: Users },
  { href: "/admin/chats", label: "Сообщения", Icon: ChatCircleDots, badge: 5 },
  { href: "/admin/analytics", label: "Аналитика", Icon: ChartLine },
];

const bottom: Nav[] = [
  { href: "/admin/notifications", label: "Уведомления", Icon: Bell },
  { href: "/admin/settings", label: "Настройки", Icon: Gear },
];

export default function AdminSidebar() {
  const path = usePathname();
  return (
    <aside className="w-64 bg-ton-white border-r border-ton-gray-100 flex flex-col h-screen sticky top-0">
      <div className="px-5 py-5 border-b border-ton-gray-100 flex items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/moscow.png"
          alt="f4f"
          className="w-9 h-9 rounded-xl object-cover"
        />
        <div>
          <div className="font-bold text-[15px]">Flats for Friends</div>
          <div className="text-[11px] text-ton-gray-500">Админ-панель</div>
        </div>
      </div>

      <nav className="flex-1 py-3 px-2 space-y-0.5">
        {main.map((n) => {
          const active = path === n.href;
          const Icon = n.Icon;
          return (
            <Link
              key={n.href}
              href={n.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium ${
                active
                  ? "bg-ton-blue-soft text-ton-blue"
                  : "text-ton-gray-600 hover:bg-ton-gray-50"
              }`}
            >
              <Icon size={20} weight={active ? "fill" : "regular"} />
              <span className="flex-1">{n.label}</span>
              {n.badge && (
                <span className="bg-ton-red text-white text-[11px] font-semibold rounded-full px-2 py-0.5">
                  {n.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="px-2 py-2 border-t border-ton-gray-100 space-y-0.5">
        {bottom.map((n) => {
          const Icon = n.Icon;
          return (
            <Link
              key={n.href}
              href={n.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium text-ton-gray-600 hover:bg-ton-gray-50"
            >
              <Icon size={20} weight="regular" />
              {n.label}
            </Link>
          );
        })}
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium text-ton-red hover:bg-red-50 w-full">
          <SignOut size={20} weight="regular" />
          Выйти
        </button>
      </div>

      <div className="px-3 py-3 border-t border-ton-gray-100 flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-white font-semibold text-[13px]">
          Л
        </div>
        <div className="min-w-0">
          <div className="font-semibold text-[13px] truncate">Лиза</div>
          <div className="text-[11px] text-ton-gray-500 truncate">@manager_lizi</div>
        </div>
      </div>
    </aside>
  );
}
