import { listings } from "@/lib/data";
import {
  CheckCircle,
  XCircle,
  ChatCircle,
  Clock,
  MapPin,
  Funnel,
} from "@phosphor-icons/react/dist/ssr";

const queue = [
  ...listings,
  ...listings.slice(0, 2),
  ...listings.slice(1, 4),
].map((l, i) => ({
  ...l,
  id: l.id + "-" + i,
  status: (["new", "review", "new", "review", "new"] as const)[i % 5],
  author: ["Дмитрий М.", "Анна С.", "Артём К.", "Мария В.", "Игорь П."][i % 5],
  submitted: ["5 мин назад", "12 мин назад", "1 ч назад", "2 ч назад", "3 ч назад"][i % 5],
}));

export default function ModerationPage() {
  return (
    <div>
      <header className="bg-ton-white border-b border-ton-gray-100 px-8 h-16 flex items-center sticky top-0 z-30">
        <div>
          <div className="text-xl font-bold">Модерация</div>
          <div className="text-[12px] text-ton-gray-500">{queue.length} объявлений в очереди</div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button className="flex items-center gap-2 h-10 px-4 rounded-full border border-ton-gray-200 bg-ton-white text-[13px] font-medium">
            <Funnel size={16} weight="regular" />
            Фильтры
          </button>
          <button className="h-10 px-4 rounded-full bg-ton-blue text-white text-[13px] font-semibold">
            Массовые действия
          </button>
        </div>
      </header>

      <div className="p-8">
        <div className="flex gap-2 mb-5">
          {[
            { label: "Все", count: queue.length, active: true },
            { label: "Новые", count: 7 },
            { label: "На проверке", count: 3 },
            { label: "Одобренные", count: 124 },
            { label: "Отклонённые", count: 8 },
          ].map((t) => (
            <button
              key={t.label}
              className={`flex items-center gap-2 h-10 px-4 rounded-full text-[13px] font-medium border ${
                t.active
                  ? "bg-ton-black text-white border-ton-black"
                  : "bg-ton-white text-ton-gray-600 border-ton-gray-200"
              }`}
            >
              {t.label}
              <span
                className={`text-[11px] rounded-full px-1.5 ${
                  t.active ? "bg-white/20" : "bg-ton-gray-100"
                }`}
              >
                {t.count}
              </span>
            </button>
          ))}
        </div>

        <div className="bg-ton-white rounded-2xl border border-ton-gray-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-ton-gray-50 text-[12px] text-ton-gray-500 uppercase font-semibold">
              <tr>
                <th className="text-left px-5 py-3 w-12">
                  <input type="checkbox" />
                </th>
                <th className="text-left px-3 py-3">Объявление</th>
                <th className="text-left px-3 py-3">Автор</th>
                <th className="text-left px-3 py-3">Цена</th>
                <th className="text-left px-3 py-3">Статус</th>
                <th className="text-left px-3 py-3">Получено</th>
                <th className="text-right px-5 py-3">Действия</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((q) => (
                <tr key={q.id} className="border-t border-ton-gray-100 hover:bg-ton-gray-50">
                  <td className="px-5 py-3">
                    <input type="checkbox" />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={q.photos[0]} alt="" className="w-12 h-12 rounded-xl object-cover" />
                      <div className="min-w-0">
                        <div className="font-semibold text-[13px] truncate max-w-[280px]">
                          {q.title}
                        </div>
                        <div className="text-[12px] text-ton-gray-500 flex items-center gap-1">
                          <MapPin size={11} weight="fill" className="text-ton-blue" />
                          м. {q.metro} · {q.area} м²
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-[13px]">{q.author}</td>
                  <td className="px-3 py-3 font-mono text-[13px] font-semibold">
                    {q.price.toLocaleString("ru-RU")} ₽
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`text-[11px] font-semibold uppercase rounded-full px-2 py-1 ${
                        q.status === "new"
                          ? "bg-ton-blue-soft text-ton-blue"
                          : "bg-amber-100 text-ton-amber"
                      }`}
                    >
                      {q.status === "new" ? "новое" : "на проверке"}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-[12px] text-ton-gray-500 flex items-center gap-1">
                    <Clock size={12} weight="regular" />
                    {q.submitted}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-1.5 justify-end">
                      <button className="w-9 h-9 rounded-xl bg-ton-green/10 text-ton-green flex items-center justify-center hover:bg-ton-green/20">
                        <CheckCircle size={18} weight="fill" />
                      </button>
                      <button className="w-9 h-9 rounded-xl bg-ton-red/10 text-ton-red flex items-center justify-center hover:bg-ton-red/20">
                        <XCircle size={18} weight="fill" />
                      </button>
                      <button className="w-9 h-9 rounded-xl bg-ton-gray-100 text-ton-gray-600 flex items-center justify-center hover:bg-ton-gray-200">
                        <ChatCircle size={18} weight="fill" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
