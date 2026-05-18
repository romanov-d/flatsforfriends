"use client";
import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import TopBar from "@/components/TopBar";
import Avatar from "@/components/Avatar";
import Link from "next/link";
import {
  Heart,
  Buildings,
  Bell,
  Globe,
  CaretRight,
  Eye,
  ChatCircleDots,
  Notepad,
  Plus,
} from "@phosphor-icons/react/dist/ssr";
import type { ComponentType } from "react";

type IconType = ComponentType<{ size?: number; weight?: "fill" | "regular" | "bold"; className?: string }>;
type Item = { Icon: IconType; label: string; value?: string; badge?: number; href: string };

const tenantItems: Item[] = [
  { Icon: Heart, label: "Избранное", value: "3", href: "/favorites" },
  { Icon: Eye, label: "История просмотров", value: "24", href: "/favorites" },
  { Icon: Bell, label: "Подписки на поиск", value: "2", href: "/search" },
  { Icon: ChatCircleDots, label: "Мои чаты", badge: 8, href: "/messages" },
];

const ownerItems: Item[] = [
  { Icon: Notepad, label: "Мои объявления", value: "3", href: "/my-listings" },
  { Icon: ChatCircleDots, label: "Сообщения от арендаторов", badge: 4, href: "/messages" },
  { Icon: Eye, label: "Просмотры за неделю", value: "318", href: "/my-listings" },
];

const general: Item[] = [
  { Icon: Buildings, label: "Город", value: "Москва", href: "/cities" },
  { Icon: Bell, label: "Уведомления", value: "Вкл", href: "/settings" },
  { Icon: Globe, label: "Язык", value: "Русский", href: "/settings" },
];

export default function ProfilePage() {
  const [role, setRole] = useState<"tenant" | "owner">("tenant");
  const items = role === "tenant" ? tenantItems : ownerItems;

  return (
    <div className="pb-24 bg-ton-gray-50 min-h-screen">
      <TopBar
        title="Профиль"
        large
        right={
          <Link href="/settings" className="text-ton-blue text-[14px] font-semibold">
            Изменить
          </Link>
        }
      />

      <div className="bg-ton-white px-5 pt-4 pb-5 flex items-center gap-4">
        <Avatar name="Денис" letters="Д" photo="/avatars/denis.jpg" size={72} />
        <div className="flex-1 min-w-0">
          <div className="text-xl font-bold">Романов Денис</div>
          <div className="text-ton-blue text-[14px]">@romanovd</div>
          <div className="text-ton-gray-500 text-[12px] mt-0.5">в сети</div>
        </div>
      </div>

      <div className="px-4 pt-4">
        <div className="bg-ton-gray-100 p-1 rounded-2xl grid grid-cols-2">
          <button
            onClick={() => setRole("tenant")}
            className={`py-2.5 rounded-xl text-[14px] font-semibold transition ${
              role === "tenant" ? "bg-ton-white text-ton-black shadow-sm" : "text-ton-gray-500"
            }`}
          >
            🔎 Я ищу жильё
          </button>
          <button
            onClick={() => setRole("owner")}
            className={`py-2.5 rounded-xl text-[14px] font-semibold transition ${
              role === "owner" ? "bg-ton-white text-ton-black shadow-sm" : "text-ton-gray-500"
            }`}
          >
            🏠 Я сдаю жильё
          </button>
        </div>
      </div>

      {role === "owner" && (
        <div className="px-4 pt-4">
          <Link
            href="/new"
            className="block bg-ton-blue text-white rounded-2xl p-4 flex items-center gap-3 active:bg-ton-blue-dark transition"
          >
            <div className="w-11 h-11 bg-white/20 rounded-full flex items-center justify-center">
              <Plus size={22} weight="bold" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-[15px]">Разместить объявление</div>
              <div className="text-[12px] text-white/80">Через администратора · бесплатно</div>
            </div>
            <CaretRight size={20} weight="bold" />
          </Link>
        </div>
      )}

      <Section title={role === "tenant" ? "Поиск жилья" : "Управление объявлениями"}>
        {items.map(({ Icon, label, value, badge, href }) => (
          <Row key={label} Icon={Icon} label={label} value={value} badge={badge} href={href} />
        ))}
      </Section>

      <Section title="Настройки">
        {general.map(({ Icon, label, value, href }) => (
          <Row key={label} Icon={Icon} label={label} value={value} href={href} />
        ))}
      </Section>

      <Section title="Каналы Flats for Friends">
        {[
          { name: "FFF Москва", subs: "164 112", letters: "М", logo: "/logos/moscow.png" },
          { name: "FFF Питер", subs: "10 240", letters: "П", logo: "/logos/piter.png" },
          { name: "FFF Premium", subs: "10 100", letters: "★" },
        ].map((c) => (
          <div
            key={c.name}
            className="flex items-center gap-3 px-4 py-3 bg-ton-white border-b border-ton-gray-100 last:border-b-0 last:rounded-b-2xl first:rounded-t-2xl"
          >
            {c.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={c.logo}
                alt={c.name}
                className="w-[42px] h-[42px] rounded-full object-cover"
              />
            ) : (
              <Avatar name={c.name} letters={c.letters} size={42} />
            )}
            <div className="flex-1">
              <div className="font-semibold text-[14px]">{c.name}</div>
              <div className="text-[12px] text-ton-gray-500">{c.subs} подписчиков</div>
            </div>
            <button className="px-3 py-1.5 bg-ton-blue-soft text-ton-blue rounded-full text-[12px] font-semibold">
              Открыть
            </button>
          </div>
        ))}
      </Section>

      <div className="px-4 pt-6 pb-2 text-center text-ton-gray-400 text-[12px]">
        Flats for Friends · v1.0.0
      </div>

      <BottomNav />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="px-4 pt-5">
      <div className="text-xs text-ton-gray-500 uppercase font-semibold tracking-wide mb-2 px-2">
        {title}
      </div>
      <div className="bg-ton-white rounded-2xl overflow-hidden">{children}</div>
    </div>
  );
}

function Row({ Icon, label, value, badge, href }: Item) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-4 h-13 py-3 border-b border-ton-gray-100 last:border-b-0 active:bg-ton-gray-50"
    >
      <div className="w-9 h-9 rounded-full bg-ton-blue-soft flex items-center justify-center">
        <Icon size={18} weight="fill" className="text-ton-blue" />
      </div>
      <span className="flex-1 text-[15px] text-ton-black">{label}</span>
      {value && <span className="text-ton-gray-500 text-[13px]">{value}</span>}
      {badge !== undefined && (
        <span className="bg-ton-blue text-white text-[11px] font-semibold rounded-full min-w-[20px] h-5 px-1.5 flex items-center justify-center">
          {badge}
        </span>
      )}
      <CaretRight size={16} weight="bold" className="text-ton-gray-300" />
    </Link>
  );
}
