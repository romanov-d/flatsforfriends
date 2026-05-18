import BottomNav from "@/components/BottomNav";
import TopBar from "@/components/TopBar";
import Link from "next/link";
import { listings } from "@/lib/data";
import {
  Eye,
  Heart,
  ChatCircleDots,
  PencilSimple,
  Plus,
  DotsThree,
  CheckCircle,
  Clock,
} from "@phosphor-icons/react/dist/ssr";

type Status = "active" | "review" | "rejected";
const mine = listings.slice(0, 3).map((l, i) => ({
  ...l,
  status: (["active", "review", "active"] as Status[])[i],
  contacts: [12, 0, 7][i],
  myFavs: [48, 0, 23][i],
}));

export default function MyListingsPage() {
  return (
    <div className="pb-24 bg-ton-gray-50 min-h-screen">
      <TopBar
        title="Мои объявления"
        back="/profile"
        large
        right={
          <Link
            href="/new"
            className="w-10 h-10 rounded-full bg-ton-blue text-white flex items-center justify-center"
          >
            <Plus size={20} weight="bold" />
          </Link>
        }
      />

      <div className="px-4 pt-3 flex gap-2 overflow-x-auto no-scrollbar">
        {[
          { label: "Все", count: mine.length, active: true },
          { label: "Активные", count: 2 },
          { label: "На проверке", count: 1 },
          { label: "Архив", count: 0 },
        ].map((t) => (
          <button
            key={t.label}
            className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-[13px] font-medium border ${
              t.active
                ? "bg-ton-black text-white border-ton-black"
                : "bg-ton-white text-ton-gray-600 border-ton-gray-200"
            }`}
          >
            {t.label} · {t.count}
          </button>
        ))}
      </div>

      <div className="px-3 pt-3 space-y-3">
        {mine.map((l) => (
          <div
            key={l.id}
            className="bg-ton-white rounded-3xl overflow-hidden border border-ton-gray-100"
          >
            <Link href={`/listing/${l.id}`} className="flex gap-3 p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={l.photos[0]}
                alt=""
                className="w-24 h-24 rounded-2xl object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {l.status === "active" ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase rounded-full px-2 py-0.5 bg-ton-green/10 text-ton-green">
                      <CheckCircle size={10} weight="fill" />
                      опубликовано
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase rounded-full px-2 py-0.5 bg-amber-100 text-ton-amber">
                      <Clock size={10} weight="fill" />
                      на проверке
                    </span>
                  )}
                </div>
                <div className="font-semibold text-[14px] truncate">{l.title}</div>
                <div className="text-[12px] text-ton-gray-500 truncate mt-0.5">
                  м. {l.metro} · {l.area} м²
                </div>
                <div className="text-ton-black font-bold font-mono text-[14px] mt-1">
                  {l.price.toLocaleString("ru-RU")} ₽
                  <span className="text-ton-gray-500 text-[11px] font-normal font-sans"> /мес</span>
                </div>
              </div>
              <button className="self-start p-1 -m-1 text-ton-gray-400">
                <DotsThree size={20} weight="bold" />
              </button>
            </Link>

            <div className="border-t border-ton-gray-100 px-3 py-2 grid grid-cols-3 gap-2 text-center">
              <Stat Icon={Eye} value={l.views.toLocaleString("ru-RU")} label="просмотров" />
              <Stat Icon={Heart} value={String(l.myFavs)} label="в избранном" />
              <Stat Icon={ChatCircleDots} value={String(l.contacts)} label="обращений" />
            </div>

            <div className="border-t border-ton-gray-100 px-3 py-2 flex gap-2">
              <Link
                href="#"
                className="flex-1 py-2 rounded-xl bg-ton-gray-50 text-[13px] font-medium text-center"
              >
                Поднять
              </Link>
              <Link
                href={`/my-listings/${l.id}/edit`}
                className="flex-1 py-2 rounded-xl bg-ton-blue-soft text-ton-blue text-[13px] font-semibold text-center flex items-center justify-center gap-1.5"
              >
                <PencilSimple size={14} weight="fill" />
                Редактировать
              </Link>
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}

function Stat({ Icon, value, label }: { Icon: React.ComponentType<{size?: number; weight?: "fill"|"regular"|"bold"; className?: string}>; value: string; label: string }) {
  return (
    <div>
      <div className="flex items-center justify-center gap-1 text-ton-black font-semibold text-[14px]">
        <Icon size={14} weight="fill" className="text-ton-blue" />
        {value}
      </div>
      <div className="text-[11px] text-ton-gray-500">{label}</div>
    </div>
  );
}
