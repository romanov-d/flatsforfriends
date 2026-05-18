import Link from "next/link";
import { Listing } from "@/lib/data";
import {
  MapPin,
  Ruler,
  Stack,
  House,
  Eye,
  Heart,
} from "@phosphor-icons/react/dist/ssr";

export default function ListingCard({ listing }: { listing: Listing }) {
  const photos = listing.photos.slice(0, 6);
  return (
    <Link
      href={`/listing/${listing.id}`}
      className="block bg-ton-white rounded-3xl overflow-hidden mb-3 border border-ton-gray-100 active:scale-[0.99] transition"
    >
      <div className="relative">
        <div className="grid grid-cols-3 gap-0.5">
          {photos.map((p, i) => (
            <div key={i} className="relative bg-ton-gray-100" style={{ aspectRatio: "1 / 1" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p} alt="" className="absolute inset-0 w-full h-full object-cover" />
              {i === 5 && listing.photos.length > 6 && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-semibold text-lg">
                  +{listing.photos.length - 6}
                </div>
              )}
            </div>
          ))}
        </div>
        <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 backdrop-blur flex items-center justify-center text-ton-black active:bg-white">
          <Heart size={18} weight="regular" />
        </button>
        <div className="absolute top-3 left-3 bg-ton-blue text-white text-xs font-semibold px-2.5 py-1 rounded-full">
          {listing.type}
        </div>
      </div>

      <div className="px-4 py-3.5">
        <div className="flex items-baseline justify-between gap-2 mb-1.5">
          <div className="text-ton-black text-xl font-bold font-mono">
            {listing.price.toLocaleString("ru-RU")} ₽
          </div>
          <div className="text-ton-gray-500 text-xs">/ мес</div>
        </div>
        <div className="font-semibold text-[15px] text-ton-black mb-2">{listing.title}</div>
        <div className="text-[13px] text-ton-gray-600 flex items-center gap-1.5 mb-2">
          <MapPin size={14} weight="fill" className="text-ton-blue" />
          м. {listing.metro} · {listing.address}
        </div>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[12px] text-ton-gray-500">
          <span className="flex items-center gap-1">
            <Ruler size={13} weight="regular" /> {listing.area} м²
          </span>
          <span className="flex items-center gap-1">
            <Stack size={13} weight="regular" /> этаж {listing.floor}
          </span>
          <span className="flex items-center gap-1">
            <House size={13} weight="regular" /> {listing.rooms} комн.
          </span>
        </div>
      </div>

      <div className="px-4 pb-3 flex items-center gap-1.5">
        {listing.reactions.map((r) => (
          <span
            key={r.emoji}
            className="bg-ton-blue-soft text-ton-blue-dark text-[12px] rounded-full px-2 py-0.5 flex items-center gap-1 font-semibold"
          >
            <span>{r.emoji}</span>
            <span>{r.count}</span>
          </span>
        ))}
        <span className="ml-auto text-ton-gray-400 text-xs flex items-center gap-2">
          <span className="flex items-center gap-1">
            <Eye size={13} weight="regular" />
            {listing.views.toLocaleString("ru-RU")}
          </span>
          <span>{listing.date}</span>
        </span>
      </div>
    </Link>
  );
}
