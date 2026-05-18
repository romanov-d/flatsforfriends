import TopBar from "@/components/TopBar";
import {
  Bell,
  Globe,
  Moon,
  Lock,
  Question,
  ShieldCheck,
  CaretRight,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

const groups = [
  {
    title: "Аккаунт",
    rows: [
      { Icon: Lock, label: "Конфиденциальность", value: "Все" },
      { Icon: ShieldCheck, label: "Безопасность", value: "2FA выкл." },
    ],
  },
  {
    title: "Уведомления",
    rows: [
      { Icon: Bell, label: "Push", value: "Вкл." },
      { Icon: Bell, label: "Email", value: "Выкл." },
    ],
  },
  {
    title: "Интерфейс",
    rows: [
      { Icon: Moon, label: "Тёмная тема", value: "Авто" },
      { Icon: Globe, label: "Язык", value: "Русский" },
    ],
  },
  {
    title: "Поддержка",
    rows: [{ Icon: Question, label: "FAQ", value: "" }],
  },
];

export default function SettingsPage() {
  return (
    <div className="pb-10 bg-ton-gray-50 min-h-screen">
      <TopBar title="Настройки" back="/profile" />
      <div className="px-4 pt-4 space-y-5">
        {groups.map((g) => (
          <div key={g.title}>
            <div className="text-xs text-ton-gray-500 uppercase font-semibold tracking-wide mb-2 px-2">
              {g.title}
            </div>
            <div className="bg-ton-white rounded-2xl overflow-hidden">
              {g.rows.map(({ Icon, label, value }) => (
                <Link
                  key={label}
                  href="#"
                  className="flex items-center gap-3 px-4 h-12 border-b border-ton-gray-100 last:border-b-0 active:bg-ton-gray-50"
                >
                  <div className="w-9 h-9 rounded-full bg-ton-blue-soft flex items-center justify-center">
                    <Icon size={18} weight="fill" className="text-ton-blue" />
                  </div>
                  <span className="flex-1 text-[15px]">{label}</span>
                  {value && <span className="text-ton-gray-500 text-[13px]">{value}</span>}
                  <CaretRight size={16} weight="bold" className="text-ton-gray-300" />
                </Link>
              ))}
            </div>
          </div>
        ))}
        <button className="w-full py-3 text-ton-red font-semibold text-[15px]">
          Выйти из аккаунта
        </button>
      </div>
    </div>
  );
}
