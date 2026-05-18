import Avatar from "./Avatar";
import { City } from "@/lib/data";

export default function CityAvatar({
  city,
  size = 44,
}: {
  city: { name: string; emoji: string; logo?: string } | City;
  size?: number;
}) {
  if (city.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={city.logo}
        alt={city.name}
        className="rounded-full object-cover flex-shrink-0"
        style={{ width: size, height: size }}
      />
    );
  }
  return <Avatar name={`FFF ${city.name}`} letters={city.emoji} size={size} />;
}
