import BottomNav from "@/components/BottomNav";
import ListingCard from "@/components/ListingCard";
import TopBar from "@/components/TopBar";
import { listings } from "@/lib/data";
import {
  MagnifyingGlass,
  PawPrint,
  Users,
  Cigarette,
  Baby,
  Couch,
  Mountains,
  WashingMachine,
  ForkKnife,
} from "@phosphor-icons/react/dist/ssr";

const features = [
  { Icon: PawPrint, label: "С животными" },
  { Icon: Baby, label: "С детьми" },
  { Icon: Users, label: "Для семьи" },
  { Icon: Cigarette, label: "Не курить" },
  { Icon: Couch, label: "С мебелью" },
  { Icon: Mountains, label: "Балкон" },
  { Icon: WashingMachine, label: "Стиралка" },
  { Icon: ForkKnife, label: "Посудомойка" },
];

export default function SearchPage() {
  return (
    <div className="pb-24 bg-ton-gray-50 min-h-screen">
      <TopBar title="Поиск" back="/" />

      <div className="px-4 pt-3 pb-2 bg-ton-white">
        <div className="bg-ton-gray-50 rounded-2xl px-4 h-12 flex items-center gap-2">
          <MagnifyingGlass size={18} weight="bold" className="text-ton-gray-400" />
          <input
            placeholder="Адрес, метро, район"
            className="flex-1 bg-transparent outline-none text-[15px] placeholder:text-ton-gray-400"
          />
        </div>
      </div>

      <div className="bg-ton-white px-4 pt-4 pb-5 space-y-5 border-b border-ton-gray-100">
        <Section title="Город">
          <Chips items={["Москва", "Санкт-Петербург", "Екатеринбург", "Казань", "Сочи"]} active={0} />
        </Section>

        <Section title="Тип жилья">
          <Chips items={["Комната", "Студия", "1-комн", "2-комн", "3-комн+"]} active={-1} />
        </Section>

        <Section title="Цена, ₽/мес" right={<span className="text-ton-blue font-mono text-[13px]">20 000 — 120 000</span>}>
          <div className="h-2 bg-ton-gray-100 rounded-full relative mt-3">
            <div className="absolute left-[10%] right-[20%] h-full bg-ton-blue rounded-full" />
            <div className="absolute left-[10%] -translate-x-1/2 -top-1.5 w-5 h-5 rounded-full bg-ton-white border-2 border-ton-blue" />
            <div className="absolute right-[20%] translate-x-1/2 -top-1.5 w-5 h-5 rounded-full bg-ton-white border-2 border-ton-blue" />
          </div>
        </Section>

        <Section title="Условия">
          <div className="flex flex-wrap gap-2 mt-1">
            {features.map(({ Icon, label }, i) => (
              <button
                key={label}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium border ${
                  i < 2
                    ? "bg-ton-blue-soft text-ton-blue-dark border-ton-blue"
                    : "bg-ton-white text-ton-gray-600 border-ton-gray-200"
                }`}
              >
                <Icon size={14} weight="fill" />
                {label}
              </button>
            ))}
          </div>
        </Section>

        <Section title="Метро">
          <input
            placeholder="Например, Чистые пруды"
            className="w-full bg-ton-gray-50 rounded-xl px-4 h-11 outline-none text-[14px] placeholder:text-ton-gray-400 mt-1"
          />
        </Section>
      </div>

      <div className="px-4 py-3 flex items-center justify-between bg-ton-gray-50">
        <span className="text-sm font-semibold">Найдено {listings.length} объявлений</span>
        <button className="text-ton-blue text-sm font-semibold">Сбросить</button>
      </div>

      <div className="px-3">
        {listings.map((l) => (
          <ListingCard key={l.id} listing={l} />
        ))}
      </div>

      <BottomNav />
    </div>
  );
}

function Section({ title, right, children }: { title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="text-xs text-ton-gray-500 uppercase font-semibold tracking-wide">{title}</div>
        {right}
      </div>
      {children}
    </div>
  );
}

function Chips({ items, active }: { items: string[]; active: number }) {
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4">
      {items.map((c, i) => (
        <button
          key={c}
          className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-[13px] font-medium border ${
            i === active
              ? "bg-ton-black text-white border-ton-black"
              : "bg-ton-white text-ton-gray-600 border-ton-gray-200"
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
