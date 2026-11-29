import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client";
import { DEMO_USER_ID } from "../src/utils/constant";

type SeedProfile = {
  id: string;
  name: string;
  age: number;
  photoUrl: string;
  bio: string;
  city: string;
  interests: string[];
};

const profileRows: Array<[string, string, number, string, string, string[]]> = [
  [
    "maya-patel",
    "Maya Patel",
    24,
    "Golden-hour walks, awkward dance floors, and finding the best dosa in town.",
    "Bengaluru",
    ["Photography", "Coffee", "Indie music"],
  ],
  [
    "zara-khan",
    "Zara Khan",
    26,
    "Architect by day, amateur ceramicist on weekends. Always planning the next tiny adventure.",
    "Mumbai",
    ["Design", "Pottery", "Travel"],
  ],
  [
    "ananya-iyer",
    "Ananya Iyer",
    23,
    "Med student with a soft spot for street dogs and second-hand bookshops.",
    "St. John's Medical College",
    ["Books", "Dogs", "Badminton"],
  ],
  [
    "riya-mehta",
    "Riya Mehta",
    25,
    "I make playlists for every mood and a questionable amount of pasta.",
    "Pune",
    ["Cooking", "R&B", "Films"],
  ],
  [
    "sana-ali",
    "Sana Ali",
    27,
    "Looking for someone to split dessert with after a really good dinner.",
    "Hyderabad",
    ["Food", "Stand-up", "Yoga"],
  ],
  [
    "isha-kapoor",
    "Isha Kapoor",
    24,
    "Product designer. Will stop for any dog wearing a sweater.",
    "Delhi",
    ["Design", "Dogs", "Museums"],
  ],
  [
    "kavya-reddy",
    "Kavya Reddy",
    26,
    "Weekend runner, weekday dreamer. Teach me your favourite recipe?",
    "Bengaluru",
    ["Running", "Cooking", "Podcasts"],
  ],
  [
    "meera-nair",
    "Meera Nair",
    28,
    "Marine biologist temporarily landlocked, permanently curious.",
    "Kochi",
    ["Diving", "Nature", "Documentaries"],
  ],
  [
    "diya-shah",
    "Diya Shah",
    22,
    "Psych major with a camera roll full of sunsets and friends laughing.",
    "Christ University",
    ["Psychology", "Photography", "Chai"],
  ],
  [
    "tara-joshi",
    "Tara Joshi",
    25,
    "I know a lot about wine for someone who usually orders a beer.",
    "Mumbai",
    ["Wine bars", "Cricket", "Writing"],
  ],
  [
    "naina-verma",
    "Naina Verma",
    27,
    "Trying every Pilates studio so you don't have to. Brunch recommendations welcome.",
    "Gurugram",
    ["Pilates", "Brunch", "Fashion"],
  ],
  [
    "aisha-mirza",
    "Aisha Mirza",
    23,
    "Law student. Competitive at board games, collaborative everywhere else.",
    "NLSIU",
    ["Board games", "Law", "Baking"],
  ],
  [
    "simran-kaur",
    "Simran Kaur",
    26,
    "If there's live music, I'm already there. If there's fries, save me some.",
    "Chandigarh",
    ["Live music", "Fries", "Road trips"],
  ],
  [
    "priya-menon",
    "Priya Menon",
    29,
    "I turn data into stories and Sunday mornings into elaborate breakfasts.",
    "Bengaluru",
    ["Data", "Breakfast", "Cycling"],
  ],
  [
    "leela-roy",
    "Leela Roy",
    24,
    "A little too invested in F1 and finding the perfect black coffee.",
    "Kolkata",
    ["Formula 1", "Coffee", "Art"],
  ],
  [
    "avani-desai",
    "Avani Desai",
    25,
    "Part-time singer in the shower, full-time seeker of hidden beaches.",
    "Goa",
    ["Singing", "Beaches", "Thrifting"],
  ],
  [
    "neha-bansal",
    "Neha Bansal",
    28,
    "Building things for the internet and baking cinnamon rolls for the neighbours.",
    "Noida",
    ["Startups", "Baking", "Cats"],
  ],
  [
    "alia-sen",
    "Alia Sen",
    23,
    "English lit, terrible puns, and a perfectly overpacked tote bag.",
    "Jadavpur University",
    ["Poetry", "Theatre", "Vintage"],
  ],
  [
    "sophia-dsouza",
    "Sophia D'Souza",
    27,
    "The friend who says yes to karaoke and books the trip.",
    "Mumbai",
    ["Karaoke", "Travel", "Cocktails"],
  ],
  [
    "kriti-saxena",
    "Kriti Saxena",
    26,
    "I read menus before I pick restaurants. It's a system.",
    "Jaipur",
    ["Food", "Reading", "Sketching"],
  ],
  [
    "pari-malhotra",
    "Pari Malhotra",
    22,
    "Computer science, indie games, and the most enthusiastic plant parent you'll meet.",
    "IIIT Hyderabad",
    ["Gaming", "Plants", "Coding"],
  ],
  [
    "tanvi-rao",
    "Tanvi Rao",
    28,
    "Newly obsessed with climbing walls. Looking for a patient belay partner.",
    "Bengaluru",
    ["Climbing", "Matcha", "Travel"],
  ],
  [
    "rhea-mukherjee",
    "Rhea Mukherjee",
    25,
    "Copywriter who notices the small things. Currently: good typefaces and great laughs.",
    "Kolkata",
    ["Writing", "Typography", "Comedy"],
  ],
  [
    "pihu-agrawal",
    "Pihu Agrawal",
    24,
    "Give me a long train ride, a window seat, and a snack itinerary.",
    "Lucknow",
    ["Travel", "Snacks", "Hindi cinema"],
  ],
  [
    "arjun-malhotra",
    "Arjun Malhotra",
    27,
    "Software engineer, Sunday footballer, disproportionately excited about ramen.",
    "Bengaluru",
    ["Football", "Ramen", "Tech"],
  ],
  [
    "vivaan-sharma",
    "Vivaan Sharma",
    25,
    "Usually at a gig, on a bike, or making an overly specific playlist.",
    "Delhi",
    ["Cycling", "Concerts", "Music"],
  ],
  [
    "kabir-singh",
    "Kabir Singh",
    28,
    "Photographer chasing good light and better conversations.",
    "Mumbai",
    ["Photography", "Travel", "Coffee"],
  ],
  [
    "rohan-gupta",
    "Rohan Gupta",
    24,
    "Lawyer in training. Ask me about my carefully curated noodle rankings.",
    "Symbiosis Law School",
    ["Food", "Tennis", "Podcasts"],
  ],
  [
    "dev-kulkarni",
    "Dev Kulkarni",
    26,
    "Weekend trekker and weekday spreadsheet optimist.",
    "Pune",
    ["Hiking", "Finance", "Chai"],
  ],
  [
    "ishaan-kapoor",
    "Ishaan Kapoor",
    29,
    "Architect with strong opinions on chairs and weak resistance to ice cream.",
    "Chandigarh",
    ["Architecture", "Ice cream", "Museums"],
  ],
  [
    "aditya-nair",
    "Aditya Nair",
    23,
    "Medical intern who can make a mean masala omelette after a night shift.",
    "Kochi",
    ["Cooking", "Swimming", "Films"],
  ],
  [
    "yash-jain",
    "Yash Jain",
    27,
    "Startup operator, terrible golfer, excellent at picking wine for friends.",
    "Gurugram",
    ["Startups", "Golf", "Wine"],
  ],
];

const profiles: SeedProfile[] = profileRows.map(
  ([id, name, age, bio, city, interests], index) => ({
    id,
    name,
    age,
    bio,
    city,
    interests,
    photoUrl: `https://i.pravatar.cc/900?img=${index + 10}`,
  }),
);

const connectionString = process.env.DATABASE_URL;
if (!connectionString)
  throw new Error("DATABASE_URL is required to seed the database.");

const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: connectionString }),
});

async function main() {
  await prisma.user.upsert({
    where: { id: DEMO_USER_ID },
    update: {},
    create: {
      id: DEMO_USER_ID,
      name: "Aarav Sharma",
      age: 26,
      photoUrl: "https://i.pravatar.cc/900?img=68",
      bio: "Here for good coffee, good company, and an even better weekend plan.",
      city: "Bengaluru",
      interests: JSON.stringify(["Coffee", "Travel", "Films"]),
    },
  });

  await prisma.$transaction(
    profiles.map((profile) =>
      prisma.user.upsert({
        where: { id: profile.id },
        update: {
          name: profile.name,
          age: profile.age,
          photoUrl: profile.photoUrl,
          bio: profile.bio,
          city: profile.city,
          interests: JSON.stringify(profile.interests),
        },
        create: { ...profile, interests: JSON.stringify(profile.interests) },
      }),
    ),
  );

  /* These are deliberately one-way likes. They are only used by server-side
  match detection when the demo user later likes the same profile. */
  await prisma.$transaction(
    [
      "maya-patel",
      "zara-khan",
      "sana-ali",
      "meera-nair",
      "simran-kaur",
      "arjun-malhotra",
      "kabir-singh",
      "dev-kulkarni",
    ].map((swiperId) =>
      prisma.swipe.upsert({
        where: { swiperId_targetId: { swiperId, targetId: DEMO_USER_ID } },
        update: {},
        create: { swiperId, targetId: DEMO_USER_ID, action: "LIKE" },
      }),
    ),
  );

  console.log(
    `Seeded ${profiles.length} discovery profiles and incoming demo likes.`,
  );
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
