import TopBar from "@/components/TopBar";
import { listings } from "@/lib/data";
import { notFound } from "next/navigation";
import { Plus, Trash, DotsSixVertical } from "@phosphor-icons/react/dist/ssr";

export default async function EditListing({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const l = listings.find((x) => x.id === id);
  if (!l) return notFound();

  const fields = [
    { label: "Заголовок", value: l.title },
    { label: "Город", value: l.city },
    { label: "Метро", value: l.metro },
    { label: "Адрес", value: l.address },
    { label: "Площадь, м²", value: String(l.area) },
    { label: "Этаж", value: l.floor },
    { label: "Цена, ₽/мес", value: l.price.toLocaleString("ru-RU") },
    { label: "Депозит, ₽", value: l.deposit.toLocaleString("ru-RU") },
  ];

  return (
    <div className="pb-28 bg-ton-gray-50 min-h-screen">
      <TopBar title="Редактирование" back="/my-listings" />

      <div className="px-4 py-4 space-y-4">
        <Section title="Фотографии">
          <div className="grid grid-cols-3 gap-2">
            {l.photos.slice(0, 5).map((p, i) => (
              <div key={i} className="relative aspect-square rounded-2xl overflow-hidden group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p} alt="" className="absolute inset-0 w-full h-full object-cover" />
                <button className="absolute top-1 right-1 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center">
                  <Trash size={12} weight="bold" />
                </button>
                <div className="absolute bottom-1 left-1 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded font-semibold flex items-center gap-0.5">
                  <DotsSixVertical size={10} weight="bold" />
                  {i + 1}
                </div>
              </div>
            ))}
            <button className="aspect-square bg-ton-white rounded-2xl flex flex-col items-center justify-center text-ton-gray-500 text-[12px] border-2 border-dashed border-ton-gray-200 gap-1">
              <Plus size={24} weight="bold" />
              <span>Добавить</span>
            </button>
          </div>
        </Section>

        {fields.map((f) => (
          <Section key={f.label} title={f.label}>
            <input
              defaultValue={f.value}
              className="w-full bg-ton-white rounded-2xl h-12 px-4 text-[14px] outline-none border border-ton-gray-100 focus:border-ton-blue"
            />
          </Section>
        ))}

        <Section title="Описание">
          <textarea
            rows={6}
            defaultValue={l.description}
            className="w-full bg-ton-white rounded-2xl p-4 text-[14px] outline-none resize-none border border-ton-gray-100 focus:border-ton-blue"
          />
        </Section>

        <Section title="Условия">
          <div className="flex flex-wrap gap-2">
            {["С животными", "С детьми", "Не курить", "С мебелью", "Балкон"].map((t, i) => (
              <button
                key={t}
                className={`px-3 py-1.5 rounded-full text-[13px] font-medium border ${
                  i < 2
                    ? "bg-ton-blue-soft text-ton-blue-dark border-ton-blue"
                    : "bg-ton-white text-ton-gray-600 border-ton-gray-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </Section>

        <button className="w-full py-3 text-ton-red font-medium text-[14px]">
          Удалить объявление
        </button>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-ton-white border-t border-ton-gray-100 px-4 py-3 flex gap-2 z-50">
        <button className="flex-1 h-12 rounded-2xl bg-ton-gray-100 font-semibold text-[14px]">
          Отменить
        </button>
        <button className="flex-1 h-12 rounded-2xl bg-ton-blue text-white font-semibold text-[14px]">
          Сохранить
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
