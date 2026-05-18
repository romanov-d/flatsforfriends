import TopBar from "@/components/TopBar";
import Avatar from "@/components/Avatar";
import Link from "next/link";
import { chats, messagesByChat, listings } from "@/lib/data";
import { notFound } from "next/navigation";
import {
  DotsThree,
  Paperclip,
  Smiley,
  PaperPlaneRight,
  Checks,
  Check,
} from "@phosphor-icons/react/dist/ssr";

export default async function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const chat = chats.find((c) => c.id === id);
  if (!chat) return notFound();

  const msgs = messagesByChat[id] ?? [
    { id: "x1", text: "Здравствуйте!", time: "12:00", out: true, read: true },
    { id: "x2", text: "Здравствуйте! Чем могу помочь?", time: "12:01", out: false },
  ];

  const listing = chat.listingId ? listings.find((l) => l.id === chat.listingId) : null;

  return (
    <div className="min-h-screen flex flex-col bg-ton-gray-50">
      <TopBar
        title={chat.name}
        subtitle={chat.online ? "в сети" : "был(а) недавно"}
        back="/messages"
        avatar={<Avatar name={chat.name} letters={chat.avatar} photo={chat.photo} size={36} />}
        right={
          <button className="p-2 text-ton-gray-500">
            <DotsThree size={22} weight="bold" />
          </button>
        }
      />

      {listing && (
        <Link
          href={`/listing/${listing.id}`}
          className="flex items-center gap-3 px-4 py-2.5 bg-ton-white border-b border-ton-gray-100"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={listing.photos[0]} alt="" className="w-11 h-11 rounded-xl object-cover" />
          <div className="flex-1 min-w-0 border-l-2 border-ton-blue pl-3">
            <div className="text-ton-blue text-[12px] font-semibold uppercase tracking-wide">
              Объявление
            </div>
            <div className="text-[13px] truncate text-ton-black">
              {listing.title} · м. {listing.metro}
            </div>
          </div>
          <div className="text-ton-black font-bold font-mono text-[14px]">
            {listing.price.toLocaleString("ru-RU")} ₽
          </div>
        </Link>
      )}

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-2 pb-28">
        <div className="text-center text-[11px] text-ton-gray-400 my-3">
          <span className="bg-ton-white px-3 py-1 rounded-full border border-ton-gray-100">
            сегодня
          </span>
        </div>
        {msgs.map((m) => (
          <div key={m.id} className={`flex ${m.out ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[78%] px-3.5 py-2 rounded-2xl text-[14px] ${
                m.out
                  ? "bg-ton-blue text-white rounded-br-md"
                  : "bg-ton-white text-ton-black rounded-bl-md border border-ton-gray-100"
              }`}
            >
              <div>{m.text}</div>
              <div
                className={`text-[10px] mt-0.5 text-right flex items-center justify-end gap-1 ${
                  m.out ? "text-white/70" : "text-ton-gray-400"
                }`}
              >
                <span>{m.time}</span>
                {m.out &&
                  (m.read ? (
                    <Checks size={13} weight="bold" />
                  ) : (
                    <Check size={13} weight="bold" />
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-ton-white border-t border-ton-gray-100 px-3 py-2 flex items-center gap-2 z-50">
        <button className="w-10 h-10 flex items-center justify-center text-ton-gray-500">
          <Paperclip size={22} weight="bold" />
        </button>
        <input
          placeholder="Сообщение"
          className="flex-1 bg-ton-gray-50 rounded-full px-4 h-10 outline-none text-[14px] placeholder:text-ton-gray-400"
        />
        <button className="w-10 h-10 flex items-center justify-center text-ton-gray-500">
          <Smiley size={22} weight="fill" />
        </button>
        <button className="w-10 h-10 rounded-full bg-ton-blue flex items-center justify-center text-white">
          <PaperPlaneRight size={18} weight="fill" />
        </button>
      </div>
    </div>
  );
}
