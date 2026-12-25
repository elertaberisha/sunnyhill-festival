/* =========================================================
   data.js – festival data (objects and arrays)
   The artists are placeholders: the official 2027 lineup is not out yet.
   ========================================================= */

const FESTIVAL = {
  name: "Sunny Hill Festival",
  edition: 2027,
  city: "Prishtina",
  // Example dates: 29 July – 1 August 2027
  start: new Date("2027-07-29T18:00:00+02:00"),
  end: new Date("2027-08-01T23:59:00+02:00"),
  days: [
    { id: 1, label: "Thursday", short: "Thu", date: "2027-07-29" },
    { id: 2, label: "Friday", short: "Fri", date: "2027-07-30" },
    { id: 3, label: "Saturday", short: "Sat", date: "2027-07-31" },
    { id: 4, label: "Sunday", short: "Sun", date: "2027-08-01" }
  ],
  stages: ["Main Stage", "Hill Stage", "Sunset Stage"]
};

const ARTISTS = [
  { id: 1, name: "Nova Lumen", slug: "nova-lumen", genre: "Pop", day: 1, stage: "Main Stage", time: "22:30", country: "UK", bio: "Electro-pop with choruses the whole crowd sings back." },
  { id: 2, name: "The Midnight Echo", slug: "midnight-echo", genre: "Indie Rock", day: 1, stage: "Hill Stage", time: "21:00", country: "USA", bio: "Warm guitars, '80s synths and a huge live show." },
  { id: 3, name: "Arbër Vale", slug: "arber-vale", genre: "Electronic", day: 1, stage: "Sunset Stage", time: "19:30", country: "Kosovo", bio: "A melodic DJ set to close the sunset." },
  { id: 4, name: "Velvet Rays", slug: "velvet-rays", genre: "R&B", day: 1, stage: "Hill Stage", time: "23:00", country: "France", bio: "Soft vocals, deep bass, late-night mood." },

  { id: 5, name: "Dua Skyline", slug: "dua-skyline", genre: "Pop", day: 2, stage: "Main Stage", time: "22:45", country: "Kosovo", bio: "Pop hits with millions of streams." },
  { id: 6, name: "The Iron Hills", slug: "the-iron-hills", genre: "Rock", day: 2, stage: "Main Stage", time: "20:30", country: "Germany", bio: "Classic rock with lights and pyro." },
  { id: 7, name: "Lira Moon", slug: "lira-moon", genre: "Indie Rock", day: 2, stage: "Hill Stage", time: "19:00", country: "Albania", bio: "Intimate songs that turn into anthems live." },
  { id: 8, name: "Kosmo Kids", slug: "kosmo-kids", genre: "Hip-Hop", day: 2, stage: "Sunset Stage", time: "21:30", country: "Kosovo", bio: "Fast rhymes over Balkan-flavoured beats." },

  { id: 9, name: "Orbit Nine", slug: "orbit-nine", genre: "Electronic", day: 3, stage: "Sunset Stage", time: "23:30", country: "Netherlands", bio: "Techno that keeps the hill moving until morning." },
  { id: 10, name: "Saint Elba", slug: "saint-elba", genre: "Pop", day: 3, stage: "Main Stage", time: "22:00", country: "Italy", bio: "Mediterranean pop with a full orchestra." },
  { id: 11, name: "Echo Valley", slug: "echo-valley", genre: "Indie Rock", day: 3, stage: "Hill Stage", time: "20:00", country: "Kanada", bio: "Folk-rock built on vocal harmonies." },
  { id: 12, name: "Blerta Vox", slug: "blerta-vox", genre: "R&B", day: 3, stage: "Hill Stage", time: "21:45", country: "Kosovo", bio: "Modern soul with a voice that lifts the room." },

  { id: 13, name: "Neon Tribe", slug: "neon-tribe", genre: "Hip-Hop", day: 4, stage: "Main Stage", time: "21:00", country: "USA", bio: "Neon lights and full choreography." },
  { id: 14, name: "Prishtina Strings", slug: "prishtina-strings", genre: "Rock", day: 4, stage: "Sunset Stage", time: "19:00", country: "Kosovo", bio: "A string quartet playing rock classics." },
  { id: 15, name: "Sunrise Collective", slug: "sunrise-collective", genre: "Electronic", day: 4, stage: "Hill Stage", time: "22:30", country: "Spain", bio: "Warm house music for the last night." },
  { id: 16, name: "Zero Gravity", slug: "zero-gravity", genre: "Pop", day: 4, stage: "Main Stage", time: "23:15", country: "Sweden", bio: "The big closing show, with fireworks." }
];

const TICKETS = [
  { id: "day", name: "Day ticket", price: 45, desc: "Entry for one day of your choice." },
  { id: "full", name: "Festival Pass (4 days)", price: 129, desc: "Entry for all four days." },
  { id: "vip", name: "VIP Pass (4 days)", price: 249, desc: "VIP area, fast-track entry and private toilets." }
];

const EXTRAS = [
  { id: "camping", name: "Camping (4 nights)", price: 35 },
  { id: "parking", name: "Parking", price: 15 },
  { id: "locker", name: "Locker", price: 10 }
];

// Promo codes (used to practise string handling)
const PROMO_CODES = { STUDENT10: 0.1, EARLYBIRD: 0.15 };
