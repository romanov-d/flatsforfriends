import BottomNav from "@/components/BottomNav";
import TopBar from "@/components/TopBar";
import Avatar from "@/components/Avatar";
import Link from "next/link";
import { chats } from "@/lib/data";
import {
  MagnifyingGlass,
  PencilSimple,
  PushPin,
} from "@phosphor-icons/react/dist/ssr";

export default function MessagesPage() {
  return (
    <div className="pb-24 bg-ton-white min-h-screen">
      <TopBar
        title="Сообщения"
        large
        right={
          <button className="w-10 h-10 rounded-full bg-ton-blue-soft text-ton-blue flex items-center justify-center">
            <PencilSimple size={18} weight="fill" />
          </button>
        }
      />

      <div className="px-4 py-2">
        <div className="bg-ton-gray-50 rounded-2xl px-4 h-11 flex items-center gap-2">
          <MagnifyingGlass size={16} weight="bold" className="text-ton-gray-400" />
          <input
            placeholder="Поиск"
            className="flex-1 bg-transparent outline-none text-[14px] placeholder:text-ton-gray-400"
          />
        </div>
      </div>

      <ul className="px-2">
        {chats.map((c) => (
          <li key={c.id}>
            <Link
              href={`/messages/${c.id}`}
              className="flex items-center gap-3 px-3 py-3 rounded-2xl active:bg-ton-gray-50"
            >
              <div className="relative">
                <Avatar name={c.name} letters={c.avatar} photo={c.photo} size={52} />
                {c.online && (
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-ton-green border-2 border-ton-white" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[15px] truncate text-ton-black">{c.name}</span>
                  <span className="ml-auto text-[11px] text-ton-gray-400 flex-shrink-0">
                    {c.time}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[13px] text-ton-gray-500 truncate flex-1">
                    {c.preview}
                  </span>
                  {c.pinned && (
                    <PushPin size={13} weight="fill" className="text-ton-gray-400" />
                  )}
                  {c.unread > 0 && (
                    <span className="bg-ton-blue text-white text-[11px] font-semibold rounded-full min-w-[20px] h-5 px-1.5 flex items-center justify-center">
                      {c.unread}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <BottomNav />
    </div>
  );
}
