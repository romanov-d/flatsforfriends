import { listings } from "@/lib/data";
import Link from "next/link";
import {
  TrendUp,
  TrendDown,
  Users,
  Buildings,
  Eye,
  ChatCircleDots,
  CheckCircle,
  XCircle,
  Clock,
  CaretRight,
  MagnifyingGlass,
  Bell,
} from "@phosphor-icons/react/dist/ssr";

const stats = [
  { label: "Объявлений активно", value: "1 248", delta: "+12%", up: true, Icon: Buildings },
  { label: "Пользователей", value: "164 112", delta: "+2.4K", up: true, Icon: Users },
  { label: "Просмотров за день", value: "48 921", delta: "+18%", up: true, Icon: Eye },
  { label: "Новых заявок", value: "12", delta: "-3", up: false, Icon: ChatCircleDots },
];

const queue = listings.slice(0, 4).map((l, i) => ({
  ...l,
  status: ["new", "review", "new", "review"][i] as "new" | "review",
  author: ["Дмитрий М.", "Анна С.", "Артём К.", "Мария В."][i],
  submitted: ["12 мин назад", "1 ч назад", "2 ч назад", "3 ч назад"][i],
}));

export default function AdminDashboard() {
  return (
    <div>
      <header className="bg-ton-white border-b border-ton-gray-100 px-8 h-16 flex items-center gap-4 sticky top-0 z-30">
        <div className="text-xl font-bold">Дашборд</div>
        <div className="ml-auto flex items-center gap-3">
          <div className="bg-ton-gray-50 rounded-full px-4 h-10 flex items-center gap-2 w-80">
            <MagnifyingGlass size={16} weight="bold" className="text-ton-gray-400" />
            <input
              placeholder="Поиск по объявлениям, пользователям..."
              className="flex-1 bg-transparent outline-none text-[13px] placeholder:text-ton-gray-400"
            />
          </div>
          <button className="w-10 h-10 rounded-full bg-ton-gray-50 flex items-center justify-center relative">
            <Bell size={18} weight="regular" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-ton-red rounded-full" />
          </button>
        </div>
      </header>

      <div className="p-8 space-y-6">
        <div className="grid grid-cols-4 gap-4">
          {stats.map((s) => {
            const Icon = s.Icon;
            return (
              <div key={s.label} className="bg-ton-white rounded-2xl border border-ton-gray-100 p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-ton-blue-soft flex items-center justify-center">
                    <Icon size={20} weight="fill" className="text-ton-blue" />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-[12px] font-semibold ${
                      s.up ? "text-ton-green" : "text-ton-red"
                    }`}
                  >
                    {s.up ? <TrendUp size={14} weight="bold" /> : <TrendDown size={14} weight="bold" />}
                    {s.delta}
                  </div>
                </div>
                <div className="text-2xl font-bold font-mono">{s.value}</div>
                <div className="text-[12px] text-ton-gray-500 mt-1">{s.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 bg-ton-white rounded-2xl border border-ton-gray-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="font-bold text-[16px]">Очередь модерации</div>
                <div className="text-[12px] text-ton-gray-500">12 объявлений ожидают проверки</div>
              </div>
              <Link
                href="/admin/moderation"
                className="text-ton-blue text-[13px] font-semibold flex items-center gap-1"
              >
                Все
                <CaretRight size={14} weight="bold" />
              </Link>
            </div>

            <div className="space-y-2">
              {queue.map((q) => (
                <div
                  key={q.id}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-ton-gray-50 border border-transparent hover:border-ton-gray-100"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={q.photos[0]} alt="" className="w-14 h-14 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <div className="font-semibold text-[14px] truncate">{q.title}</div>
                      <span
                        className={`text-[10px] font-semibold uppercase rounded-full px-2 py-0.5 ${
                          q.status === "new"
                            ? "bg-ton-blue-soft text-ton-blue"
                            : "bg-amber-100 text-ton-amber"
                        }`}
                      >
                        {q.status === "new" ? "новое" : "на проверке"}
                      </span>
                    </div>
                    <div className="text-[12px] text-ton-gray-500 truncate">
                      м. {q.metro} · {q.price.toLocaleString("ru-RU")} ₽ · {q.author}
                    </div>
                  </div>
                  <div className="text-[11px] text-ton-gray-400 flex items-center gap-1">
                    <Clock size={12} weight="regular" />
                    {q.submitted}
                  </div>
                  <div className="flex gap-1.5">
                    <button className="w-9 h-9 rounded-xl bg-ton-green/10 text-ton-green flex items-center justify-center hover:bg-ton-green/20">
                      <CheckCircle size={18} weight="fill" />
                    </button>
                    <button className="w-9 h-9 rounded-xl bg-ton-red/10 text-ton-red flex items-center justify-center hover:bg-ton-red/20">
                      <XCircle size={18} weight="fill" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-ton-white rounded-2xl border border-ton-gray-100 p-5">
            <div className="font-bold text-[16px] mb-1">Каналы по городам</div>
            <div className="text-[12px] text-ton-gray-500 mb-4">Активность за неделю</div>

            <div className="space-y-3">
              {[
                { name: "Москва", subs: 164112, growth: 78, active: true },
                { name: "Санкт-Петербург", subs: 82940, growth: 42 },
                { name: "Екатеринбург", subs: 8210, growth: 18 },
                { name: "Казань", subs: 4120, growth: 9 },
              ].map((c) => (
                <div key={c.name}>
                  <div className="flex items-center justify-between text-[13px] mb-1">
                    <div className="font-semibold flex items-center gap-1.5">
                      {c.name}
                      {c.active && <span className="w-1.5 h-1.5 rounded-full bg-ton-green" />}
                    </div>
                    <div className="font-mono text-ton-gray-500">
                      {c.subs.toLocaleString("ru-RU")}
                    </div>
                  </div>
                  <div className="h-1.5 bg-ton-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-ton-blue rounded-full"
                      style={{ width: `${c.growth}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-5 w-full h-10 bg-ton-blue-soft text-ton-blue rounded-xl font-semibold text-[13px]">
              + Добавить город
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-ton-white rounded-2xl border border-ton-gray-100 p-5">
            <div className="font-bold text-[16px] mb-1">Активность за 7 дней</div>
            <div className="text-[12px] text-ton-gray-500 mb-4">
              Просмотры и новые объявления
            </div>
            <ChartMock />
          </div>

          <div className="bg-ton-white rounded-2xl border border-ton-gray-100 p-5">
            <div className="font-bold text-[16px] mb-1">Последние действия</div>
            <div className="text-[12px] text-ton-gray-500 mb-4">Журнал событий</div>
            <ul className="space-y-3 text-[13px]">
              {[
                { user: "Лиза", action: "одобрила объявление", target: "Студия у м. Чистые пруды", t: "5 мин" },
                { user: "Система", action: "заблокировала пользователя", target: "@spammer_42", t: "12 мин" },
                { user: "Лиза", action: "ответила в чате", target: "Дмитрий М.", t: "23 мин" },
                { user: "Лиза", action: "отклонила объявление", target: "Комната без фото", t: "1 ч" },
                { user: "Система", action: "опубликовала на канал", target: "FFF Москва (3 поста)", t: "2 ч" },
              ].map((l, i) => (
                <li key={i} className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-ton-blue mt-2 flex-shrink-0" />
                  <div className="flex-1">
                    <span className="font-semibold">{l.user}</span>{" "}
                    <span className="text-ton-gray-500">{l.action}</span>{" "}
                    <span className="font-medium">«{l.target}»</span>
                  </div>
                  <span className="text-[11px] text-ton-gray-400">{l.t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChartMock() {
  const data = [42, 58, 35, 72, 68, 90, 78];
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-2 h-40">
      {data.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-2">
          <div className="w-full flex flex-col gap-1 items-center flex-1 justify-end">
            <div
              className="w-full bg-ton-blue rounded-md"
              style={{ height: `${(v / max) * 100}%` }}
            />
            <div
              className="w-full bg-ton-blue-soft rounded-md"
              style={{ height: `${((v * 0.6) / max) * 100}%` }}
            />
          </div>
          <div className="text-[11px] text-ton-gray-400">
            {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"][i]}
          </div>
        </div>
      ))}
    </div>
  );
}
