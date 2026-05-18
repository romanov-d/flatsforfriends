export type Listing = {
  id: string;
  title: string;
  metro: string;
  address: string;
  city: string;
  area: number;
  floor: string;
  price: number;
  deposit: number;
  type: "Комната" | "Квартира" | "Студия";
  rooms: number;
  description: string;
  photos: string[];
  date: string;
  views: number;
  reactions: { emoji: string; count: number }[];
  contact: string;
  pinned?: boolean;
};

const img = (id: number) => `/photos/${id}.jpg`;

export const listings: Listing[] = [
  {
    id: "1",
    title: "Ищем соседа/соседку 🌸",
    metro: "Варшавская",
    address: "Варшавское шоссе, 60",
    city: "Москва",
    area: 14,
    floor: "3 из 6",
    price: 32000,
    deposit: 32000,
    type: "Комната",
    rooms: 1,
    description:
      "Уютная комната в просторной квартире. Соседи — приятные ребята 25-30 лет, работающие в IT. Есть всё для комфортной жизни: новая мебель, стиральная машина, посудомойка, быстрый интернет.\n\n7-10 минут пешком до метро. Рядом парк, магазины, кафе.",
    photos: [img(1), img(2), img(3), img(4), img(5), img(6)],
    date: "сегодня в 14:32",
    views: 2418,
    reactions: [
      { emoji: "👍", count: 24 },
      { emoji: "❤️", count: 12 },
      { emoji: "🔥", count: 8 },
    ],
    contact: "@manager_lizi",
    pinned: false,
  },
  {
    id: "2",
    title: "Студия у метро ⚡️",
    metro: "Чистые пруды",
    address: "Покровка, 22",
    city: "Москва",
    area: 28,
    floor: "5 из 9",
    price: 65000,
    deposit: 65000,
    type: "Студия",
    rooms: 1,
    description:
      "Современная студия в центре Москвы. Дизайнерский ремонт, панорамные окна, вся техника. 2 минуты до метро.",
    photos: [img(7), img(8), img(9), img(10)],
    date: "сегодня в 12:04",
    views: 3120,
    reactions: [
      { emoji: "🔥", count: 47 },
      { emoji: "❤️", count: 23 },
    ],
    contact: "@manager_lizi",
  },
  {
    id: "3",
    title: "2-комнатная квартира 🏠",
    metro: "Аэропорт",
    address: "Ленинградский проспект, 71",
    city: "Москва",
    area: 56,
    floor: "8 из 14",
    price: 95000,
    deposit: 95000,
    type: "Квартира",
    rooms: 2,
    description:
      "Просторная двушка с раздельными комнатами. Свежий ремонт, мебель IKEA, балкон с видом на парк.",
    photos: [img(11), img(12), img(13), img(14), img(15)],
    date: "вчера в 19:45",
    views: 5612,
    reactions: [
      { emoji: "👍", count: 89 },
      { emoji: "❤️", count: 34 },
      { emoji: "🔥", count: 21 },
    ],
    contact: "@manager_lizi",
  },
  {
    id: "4",
    title: "Комната для девушки 🌷",
    metro: "Динамо",
    address: "Ленинградский проспект, 34",
    city: "Москва",
    area: 16,
    floor: "4 из 9",
    price: 28000,
    deposit: 14000,
    type: "Комната",
    rooms: 1,
    description: "Светлая комната, окно во двор. Соседка — студентка медицинского.",
    photos: [img(16), img(17), img(18)],
    date: "вчера в 16:22",
    views: 1876,
    reactions: [{ emoji: "❤️", count: 18 }],
    contact: "@manager_lizi",
  },
  {
    id: "5",
    title: "1-комнатная у парка 🌳",
    metro: "Сокольники",
    address: "Сокольнический Вал, 1",
    city: "Москва",
    area: 38,
    floor: "12 из 17",
    price: 58000,
    deposit: 58000,
    type: "Квартира",
    rooms: 1,
    description: "Тихая улочка в шаге от парка Сокольники. Идеально для одного или пары.",
    photos: [img(19), img(20), img(21), img(22)],
    date: "вчера в 11:08",
    views: 2945,
    reactions: [
      { emoji: "🔥", count: 31 },
      { emoji: "👍", count: 14 },
    ],
    contact: "@manager_lizi",
  },
];

export type City = {
  id: string;
  name: string;
  emoji: string;
  listings: number;
  logo?: string;
};

export const cities: City[] = [
  { id: "msk", name: "Москва", emoji: "🏛", listings: 164112, logo: "/logos/moscow.png" },
  { id: "spb", name: "Санкт-Петербург", emoji: "🌉", listings: 10240, logo: "/logos/piter.png" },
  { id: "ekb", name: "Екатеринбург", emoji: "⛰", listings: 0 },
  { id: "kzn", name: "Казань", emoji: "🕌", listings: 0 },
  { id: "sochi", name: "Сочи", emoji: "🌴", listings: 0 },
];

export type Chat = {
  id: string;
  name: string;
  avatar: string;
  photo?: string;
  preview: string;
  time: string;
  unread: number;
  online?: boolean;
  pinned?: boolean;
  listingId?: string;
};

export const chats: Chat[] = [
  {
    id: "0",
    name: "Flats for friends",
    avatar: "f4f",
    photo: "/logos/moscow.png",
    preview: "📢 5 новых объявлений по вашему запросу",
    time: "14:32",
    unread: 5,
    pinned: true,
  },
  {
    id: "1",
    name: "Лиза (менеджер)",
    avatar: "Л",
    photo: "/avatars/liza.jpg",
    preview: "Здравствуйте! Да, квартира свободна на показ завтра",
    time: "13:50",
    unread: 2,
    online: true,
    listingId: "1",
  },
  {
    id: "2",
    name: "Анна Соколова",
    avatar: "А",
    photo: "/avatars/anna.jpg",
    preview: "Вы: Спасибо, договорились на 18:00",
    time: "вчера",
    unread: 0,
    listingId: "2",
  },
  {
    id: "3",
    name: "Дмитрий",
    avatar: "Д",
    photo: "/avatars/dmitry.jpg",
    preview: "А депозит обсуждается?",
    time: "вчера",
    unread: 1,
    online: true,
    listingId: "3",
  },
  {
    id: "4",
    name: "Мария К.",
    avatar: "М",
    photo: "/avatars/maria.jpg",
    preview: "Фото можно ещё? Кухню и санузел",
    time: "пн",
    unread: 0,
    listingId: "5",
  },
  {
    id: "5",
    name: "Артём",
    avatar: "А",
    photo: "/avatars/artyom.jpg",
    preview: "Спасибо за объявление!",
    time: "пн",
    unread: 0,
  },
];

export type Message = {
  id: string;
  text: string;
  time: string;
  out: boolean;
  read?: boolean;
};

export const messagesByChat: Record<string, Message[]> = {
  "1": [
    { id: "m1", text: "Здравствуйте! Интересует комната на Варшавской", time: "13:20", out: true, read: true },
    { id: "m2", text: "Здравствуйте! Да, комната свободна 🌸", time: "13:42", out: false },
    { id: "m3", text: "Можно посмотреть завтра вечером?", time: "13:45", out: true, read: true },
    { id: "m4", text: "Конечно! В 18:00 удобно?", time: "13:48", out: false },
    { id: "m5", text: "Здравствуйте! Да, квартира свободна на показ завтра", time: "13:50", out: false },
  ],
  "0": [
    { id: "s1", text: "📢 Новое объявление по вашему запросу: Студия у м. Чистые пруды, 65 000 ₽", time: "14:32", out: false },
    { id: "s2", text: "📢 Комната для девушки, м. Динамо, 28 000 ₽", time: "14:30", out: false },
  ],
};
