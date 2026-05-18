const palette = [
  "from-sky-400 to-blue-500",
  "from-blue-400 to-cyan-500",
  "from-indigo-400 to-blue-500",
  "from-cyan-400 to-sky-500",
  "from-blue-500 to-indigo-500",
  "from-sky-500 to-blue-600",
];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export default function Avatar({
  name,
  size = 40,
  letters,
  photo,
}: {
  name: string;
  size?: number;
  letters?: string;
  photo?: string;
}) {
  if (photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photo}
        alt={name}
        className="rounded-full object-cover flex-shrink-0"
        style={{ width: size, height: size }}
      />
    );
  }
  const grad = palette[hash(name) % palette.length];
  const text = letters ?? name.slice(0, 1).toUpperCase();
  return (
    <div
      className={`rounded-full bg-gradient-to-br ${grad} flex items-center justify-center text-white font-semibold flex-shrink-0`}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {text}
    </div>
  );
}
