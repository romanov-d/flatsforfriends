import { listings } from "@/lib/data";
import TopBar from "@/components/TopBar";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Heart,
  Share,
  MapPin,
  Ruler,
  Stack,
  House,
  Door,
  Buildings,
  TelegramLogo,
  PawPrint,
  Users,
  Cigarette,
} from "@phosphor-icons/react/dist/ssr";

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = listings.find((l) => l.id === id);
  if (!listing) return notFound();

  const specs = [
    { Icon: MapPin, label: "Метро", value: "м. " + listing.metro },
    { Icon: Buildings, label: "Город", value: listing.city },
    { Icon: Ruler, label: "Площадь", value: listing.area + " м²" },
    { Icon: Stack, label: "Этаж", value: listing.floor },
    { Icon: House, label: "Тип", value: listing.type },
    { Icon: Door, label: "Комнат", value: String(listing.rooms) },
  ];

  const features = [
    { Icon: PawPrint, label: "Можно с животными" },
    { Icon: Users, label: "Для семьи / пары" },
    { Icon: Cigarette, label: "Не курить" },
  ];

  return (
    <div className="pb-28 bg-ton-white min-h-screen">
      <TopBar
        title="Объявление"
        back="/"
        right={
          <button className="p-2 rounded-full hover:bg-ton-gray-100">
            <Share size={20} weight="regular" />
          </button>
        }
      />

      <div className="relative">
        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar">
          {listing.photos.map((p, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={p}
              alt=""
              className="snap-center flex-shrink-0 w-full h-80 object-cover"
            />
          ))}
        </div>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {listing.photos.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === 0 ? "w-6 bg-white" : "w-1.5 bg-white/60"
              }`}
            />
          ))}
        </div>
        <button className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 backdrop-blur flex items-center justify-center">
          <Heart size={20} weight="regular" />
        </button>
        <div className="absolute top-3 left-3 bg-ton-blue text-white text-xs font-semibold px-2.5 py-1.5 rounded-full">
          {listing.type}
        </div>
      </div>

      <div className="px-5 py-5">
        <div className="text-3xl font-bold text-ton-black font-mono">
          {listing.price.toLocaleString("ru-RU")} ₽
          <span className="text-base text-ton-gray-500 font-sans font-normal ml-1">/ мес</span>
        </div>
        <div className="text-sm text-ton-gray-500 mt-1">
          Депозит {listing.deposit.toLocaleString("ru-RU")} ₽
        </div>
        <h1 className="text-xl font-semibold mt-3">{listing.title}</h1>
        <div className="flex items-center gap-1.5 text-ton-gray-600 text-sm mt-2">
          <MapPin size={16} weight="fill" className="text-ton-blue" />
          м. {listing.metro} · {listing.address}
        </div>
      </div>

      <div className="px-5 pb-5 grid grid-cols-2 gap-2.5">
        {specs.map(({ Icon, label, value }) => (
          <div
            key={label}
            className="bg-ton-gray-50 rounded-2xl px-4 py-3 flex items-center gap-3"
          >
            <div className="w-9 h-9 rounded-full bg-ton-white flex items-center justify-center flex-shrink-0">
              <Icon size={18} weight="fill" className="text-ton-blue" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] text-ton-gray-500">{label}</div>
              <div className="text-[14px] font-semibold truncate">{value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 pb-5">
        <div className="text-ton-gray-500 text-xs font-semibold uppercase tracking-wide mb-3">
          Условия
        </div>
        <div className="flex flex-wrap gap-2">
          {features.map(({ Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 bg-ton-blue-soft text-ton-blue-dark rounded-full px-3 py-1.5 text-[13px] font-medium"
            >
              <Icon size={15} weight="fill" />
              {label}
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 pb-5">
        <div className="text-ton-gray-500 text-xs font-semibold uppercase tracking-wide mb-2">
          На карте
        </div>
        <div className="h-44 rounded-2xl overflow-hidden relative map-mock flex items-center justify-center">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-ton-blue/20 absolute inset-0 animate-pulse" />
            <MapPin size={36} weight="fill" className="relative text-ton-blue drop-shadow" />
          </div>
        </div>
      </div>

      <div className="px-5 pb-5">
        <div className="text-ton-gray-500 text-xs font-semibold uppercase tracking-wide mb-2">
          Описание
        </div>
        <div className="text-[15px] whitespace-pre-line leading-relaxed text-ton-gray-600">
          {listing.description}
        </div>
      </div>

      <div className="px-5 pb-5">
        <div className="text-ton-gray-500 text-xs font-semibold uppercase tracking-wide mb-2">
          Контакт
        </div>
        <div className="bg-ton-gray-50 rounded-2xl px-4 py-3 flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-white font-semibold">
            Л
          </div>
          <div className="flex-1">
            <div className="font-semibold text-[15px]">Лиза (менеджер)</div>
            <div className="text-[13px] text-ton-blue">{listing.contact}</div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-ton-white border-t border-ton-gray-100 px-4 py-3 flex gap-2 z-50">
        <button className="w-13 h-13 px-4 rounded-2xl bg-ton-gray-50 flex items-center justify-center">
          <Heart size={22} weight="regular" />
        </button>
        <Link
          href="/messages/1"
          className="flex-1 h-13 py-3.5 bg-ton-blue rounded-2xl flex items-center justify-center gap-2 font-semibold text-white active:bg-ton-blue-dark transition"
        >
          <TelegramLogo size={20} weight="fill" />
          Написать
        </Link>
      </div>
    </div>
  );
}
