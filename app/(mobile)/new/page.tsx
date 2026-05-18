import TopBar from "@/components/TopBar";
import { Plus, Info } from "@phosphor-icons/react/dist/ssr";

export default function NewListingPage() {
  return (
    <div className="pb-24 bg-ton-gray-50 min-h-screen">
      <TopBar title="Новое объявление" back="/" />

      <div className="bg-ton-blue-soft mx-4 mt-3 rounded-2xl p-3 flex items-start gap-2.5 text-[13px] text-ton-blue-dark">
        <Info size={18} weight="fill" className="text-ton-blue mt-0.5 flex-shrink-0" />
        <div>
          Объявления публикуются после проверки администратором{" "}
          <span className="font-semibold">@manager_lizi</span>. Обычно 1-2 часа.
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        <Section title="Фотографии">
          <div className="grid grid-cols-3 gap-2">
            <button className="aspect-square bg-ton-white rounded-2xl flex flex-col items-center justify-center text-ton-gray-500 text-[12px] border-2 border-dashed border-ton-gray-200 gap-1">
              <Plus size={28} weight="bold" />
              <span>Добавить</span>
            </button>
            {[1, 2].map((i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={`/photos/new${i}.jpg`}
                alt=""
                className="aspect-square rounded-2xl object-cover"
              />
            ))}
          </div>
        </Section>

        {[
          { label: "Заголовок", placeholder: "Например, Уютная студия у метро" },
          { label: "Город", placeholder: "Москва" },
          { label: "Метро", placeholder: "Чистые пруды" },
          { label: "Адрес", placeholder: "Покровка, 22" },
          { label: "Площадь, м²", placeholder: "28" },
          { label: "Этаж", placeholder: "5 из 9" },
          { label: "Цена, ₽/мес", placeholder: "65 000" },
          { label: "Депозит, ₽", placeholder: "65 000" },
        ].map((f) => (
          <Section key={f.label} title={f.label}>
            <input
              placeholder={f.placeholder}
              className="w-full bg-ton-white rounded-2xl h-12 px-4 text-[14px] outline-none placeholder:text-ton-gray-400 border border-ton-gray-100 focus:border-ton-blue"
            />
          </Section>
        ))}

        <Section title="Тип жилья">
          <div className="flex gap-2">
            {["Комната", "Студия", "Квартира"].map((t, i) => (
              <button
                key={t}
                className={`flex-1 h-12 rounded-2xl text-[14px] font-medium border ${
                  i === 0
                    ? "bg-ton-black text-white border-ton-black"
                    : "bg-ton-white text-ton-gray-600 border-ton-gray-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </Section>

        <Section title="Описание">
          <textarea
            rows={5}
            placeholder="Расскажите об объекте, ремонте, соседях..."
            className="w-full bg-ton-white rounded-2xl p-4 text-[14px] outline-none placeholder:text-ton-gray-400 resize-none border border-ton-gray-100 focus:border-ton-blue"
          />
        </Section>

        <Section title="Контакт в Telegram">
          <input
            placeholder="@username"
            className="w-full bg-ton-white rounded-2xl h-12 px-4 text-[14px] outline-none placeholder:text-ton-gray-400 border border-ton-gray-100 focus:border-ton-blue"
          />
        </Section>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-ton-white border-t border-ton-gray-100 px-4 py-3 z-50">
        <button className="w-full h-13 py-3.5 bg-ton-blue rounded-2xl font-semibold text-white active:bg-ton-blue-dark transition">
          Отправить на модерацию
        </button>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs text-ton-gray-500 uppercase font-semibold tracking-wide mb-2 px-1">
        {title}
      </div>
      {children}
    </div>
  );
}
