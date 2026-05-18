import Link from "next/link";
import { ReactNode } from "react";
import { CaretLeft } from "@phosphor-icons/react/dist/ssr";

export default function TopBar({
  title,
  subtitle,
  back,
  right,
  avatar,
  large,
}: {
  title: string;
  subtitle?: string;
  back?: string;
  right?: ReactNode;
  avatar?: ReactNode;
  large?: boolean;
}) {
  return (
    <header className="sticky top-0 z-40 bg-ton-white/95 backdrop-blur border-b border-ton-gray-100">
      <div className="flex items-center h-14 px-4 gap-3">
        {back !== undefined && (
          <Link
            href={back}
            className="-ml-2 p-2 rounded-full text-ton-black hover:bg-ton-gray-100"
          >
            <CaretLeft size={20} weight="bold" />
          </Link>
        )}
        {avatar}
        <div className="flex-1 min-w-0">
          <div className={`font-semibold truncate ${large ? "text-lg" : "text-[15px]"}`}>
            {title}
          </div>
          {subtitle && (
            <div className="text-xs text-ton-gray-500 truncate">{subtitle}</div>
          )}
        </div>
        {right}
      </div>
    </header>
  );
}
