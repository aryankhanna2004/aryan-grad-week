export type ScheduleItem = {
  time: string; // e.g. "7:30 PM"
  label: string; // category/tag, e.g. "Ceremony", "Dinner", "Drive"
  name: string; // headline
  description?: string;
  image?: string;
  link?: string;
  food?: { name: string; image: string }[];
  gallery?: { name?: string; image: string }[];
  highlight?: boolean; // mark ceremonies / big moments
};

export type DayPath = {
  id: "default" | "roadtrip";
  title: string;
  tagline?: string;
  items: ScheduleItem[];
};

export type Weather = {
  high: number; // °F
  low: number; // °F
  icon: "sun" | "cloud-sun" | "cloud";
};

export type Day = {
  date: string; // "May 9"
  weekday: string; // "Saturday"
  dateISO: string; // "2026-05-09"
  headline: string;
  emoji?: string;
  weather?: Weather;
  paths: DayPath[];
};

const img = (name: string) => `/images/${name}`;

export const COUNTDOWN_TARGET_ISO = "2026-05-11T19:30:00-07:00"; // Mon May 11, 7:30 PM AZ

export const days: Day[] = [
  {
    date: "May 9",
    weekday: "Saturday",
    dateISO: "2026-05-09",
    headline: "Touchdown day.",
    emoji: "✈️",
    weather: { high: 92, low: 68, icon: "sun" },
    paths: [
      {
        id: "default",
        title: "Arrival",
        items: [
          {
            time: "2:45 PM",
            label: "Land",
            name: "PHX Sky Harbor → rental car",
            description:
              "Touch down, grab bags, pick up the rental — we're officially in Arizona.",
          },
          {
            time: "4:15 PM",
            label: "Lunch",
            name: "Quick bite near the airport",
            description: "Something light in Tempe before we head home.",
            image: img("green-corner.jpg"),
          },
          {
            time: "5:30 PM",
            label: "Rest",
            name: "Home, settle in",
            description: "Unpack, shower, recover from the flight.",
          },
          {
            time: "8:00 PM",
            label: "Dinner",
            name: "Culinary Dropout · Old Town Scottsdale",
            description:
              "Chicken bowls, crispy fried chicken, craft sodas, and live music on the patio.",
            image: img("culinary-dropout.jpg"),
            link: "https://culinarydropout.com/scottsdale",
            food: [
              { name: "Fried chicken", image: img("fried-chicken.jpg") },
              { name: "Chicken sandwich", image: img("chicken-tacos.jpg") },
            ],
          },
          {
            time: "10:00 PM",
            label: "Walk",
            name: "Old Town Scottsdale stroll",
            description:
              "Neon signs, the iconic Scottsdale arch, clock tower, and storefronts — the classic end-of-night walk.",
            link: "https://www.experiencescottsdale.com/old-town-scottsdale/",
            gallery: [
              { name: "Scottsdale arch", image: img("old-town-1.jpg") },
              { name: "Shops", image: img("old-town-2.jpg") },
              { name: "Clock tower", image: img("old-town-3.jpg") },
              { name: "Main street", image: img("old-town-4.jpg") },
            ],
          },
        ],
      },
    ],
  },
  {
    date: "May 10",
    weekday: "Sunday",
    dateISO: "2026-05-10",
    headline: "Choose your path.",
    emoji: "🌤",
    weather: { high: 88, low: 64, icon: "cloud-sun" },
    paths: [
      {
        id: "default",
        title: "Stay in town",
        tagline: "Open day — TBD. Maybe brunch, a pool day, or Old Town stroll.",
        items: [
          {
            time: "All day",
            label: "Flex",
            name: "Open schedule",
            description:
              "Keep the day loose — pool, coffee, walk Old Town, or catch up on rest before Monday's ceremony.",
            image: img("old-town-2.jpg"),
          },
        ],
      },
      {
        id: "roadtrip",
        title: "Grand Canyon roadtrip",
        tagline: "Depart Phoenix early — breakfast stop, canyon rim, overnight near the park.",
        items: [
          {
            time: "9:00 AM",
            label: "Depart",
            name: "Leave Phoenix",
            description: "Hit I-17 north — ~1 hr to breakfast.",
          },
          {
            time: "10:00 AM",
            label: "Breakfast",
            name: "Rock Springs Cafe · Black Canyon City",
            description:
              "World-famous pecan pie and a farmhouse breakfast — the classic first stop heading north.",
            image: img("rock-springs-cafe.jpg"),
            link: "https://rockspringscafe.com",
            food: [
              { name: "Eggs & sausage", image: img("breakfast-eggs.jpg") },
              { name: "Cheese omelette", image: img("breakfast-omelette.jpg") },
              { name: "Breakfast sandwich", image: img("breakfast-sandwich.jpg") },
              { name: "JD pecan pie", image: img("pecan-pie.jpg") },
            ],
          },
          {
            time: "11:00 AM",
            label: "Drive",
            name: "I-17 → AZ-64",
            description: "Two to three hours of high-desert highway.",
          },
          {
            time: "1:30 PM",
            label: "Arrive",
            name: "Grand Canyon — South Rim",
            description:
              "Mather Point → Bright Angel overlook → walk a stretch of the Rim Trail as the light changes.",
            image: img("grand-canyon.jpg"),
            link: "https://www.nps.gov/grca/",
            highlight: true,
          },
          {
            time: "6:00 PM",
            label: "Overnight",
            name: "Stay near the Canyon",
            description: "Tusayan or Williams — crash early, up for sunrise.",
          },
        ],
      },
    ],
  },
  {
    date: "May 11",
    weekday: "Monday",
    dateISO: "2026-05-11",
    headline: "Ceremony 1.",
    emoji: "🎓",
    weather: { high: 94, low: 70, icon: "sun" },
    paths: [
      {
        id: "default",
        title: "Back in town",
        items: [
          {
            time: "12:30 PM",
            label: "Lunch",
            name: "Green Corner · Tempe",
            description: "Chicken shawarma plates, falafel, manakish, fresh pita.",
            image: img("green-corner.jpg"),
            food: [
              { name: "Chicken shawarma", image: img("chicken-shawarma.jpg") },
              { name: "Falafel", image: img("falafel.jpg") },
            ],
          },
          {
            time: "6:30 PM",
            label: "Arrive",
            name: "Ceremony venue",
            description: "Seats, program, cameras ready.",
          },
          {
            time: "7:30 PM",
            label: "Ceremony",
            name: "Graduation Ceremony 1",
            description: "The main event. Finally.",
            highlight: true,
          },
          {
            time: "11:00 PM",
            label: "Late dinner",
            name: "Eureka or Blanco · Scottsdale",
            description:
              "Eureka for crispy chicken sandwiches & loaded fries, or Blanco for bright chicken tacos.",
            image: img("eureka.jpg"),
            food: [
              { name: "Fried chicken", image: img("fried-chicken.jpg") },
              { name: "Chicken tacos", image: img("chicken-tacos.jpg") },
            ],
          },
        ],
      },
      {
        id: "roadtrip",
        title: "Morning at the rim, then home",
        tagline: "Sunrise at the canyon → drive back → Ceremony 1 in the evening.",
        items: [
          {
            time: "7:00 AM",
            label: "Sunrise",
            name: "Grand Canyon rim",
            description:
              "Quiet rim, cold air, the best light of the trip. Coffee in hand.",
            image: img("grand-canyon.jpg"),
            highlight: true,
          },
          {
            time: "9:00 AM",
            label: "Chai",
            name: "The Chai Spot · Sedona",
            description:
              "Cozy floor cushions, cardamom chai, and samosas with red-rock views.",
            image: img("chai-spot.jpg"),
            link: "https://thechaispot.com",
            food: [
              { name: "Masala chai", image: img("masala-chai.jpg") },
              { name: "Samosas", image: img("samosas.jpg") },
            ],
          },
          {
            time: "12:00 PM",
            label: "Detour",
            name: "Arcosanti",
            description:
              "Paolo Soleri's experimental desert town — bronze bells, arches, midday quiet.",
            image: img("arcosanti.jpg"),
            link: "https://arcosanti.org",
          },
          {
            time: "12:30 PM",
            label: "Lunch",
            name: "Green Corner · Tempe",
            description: "Chicken shawarma back in town.",
            image: img("green-corner.jpg"),
          },
          {
            time: "6:30 PM",
            label: "Arrive",
            name: "Ceremony venue",
            description: "Back into formalwear. Deep breath.",
          },
          {
            time: "7:30 PM",
            label: "Ceremony",
            name: "Graduation Ceremony 1",
            description: "The main event. Finally.",
            highlight: true,
          },
          {
            time: "11:00 PM",
            label: "Late dinner",
            name: "Eureka or Blanco · Scottsdale",
            image: img("eureka.jpg"),
          },
        ],
      },
    ],
  },
  {
    date: "May 12",
    weekday: "Tuesday",
    dateISO: "2026-05-12",
    headline: "Errands & shopping.",
    emoji: "☀️",
    weather: { high: 96, low: 71, icon: "sun" },
    paths: [
      {
        id: "default",
        title: "Scottsdale day",
        items: [
          {
            time: "10:30 AM",
            label: "Experience",
            name: "Lotions & Potions",
            description:
              "Blend a custom fragrance — pick notes, mix, name it something ridiculous.",
            image: img("lotions-potions.jpg"),
          },
          {
            time: "1:00 PM",
            label: "Lunch",
            name: "Green Corner · round 2",
            description: "Because shawarma.",
            image: img("green-corner.jpg"),
            food: [{ name: "Chicken shawarma", image: img("chicken-shawarma.jpg") }],
          },
          {
            time: "3:00 PM",
            label: "Shopping",
            name: "Tempe Marketplace",
            description: "Outdoor shopping, fountains, fairy lights as it cools off.",
            image: img("tempe-marketplace.jpg"),
          },
          {
            time: "7:30 PM",
            label: "Dinner",
            name: "Four Peaks Brewing",
            description: "Chicken sandwich, wings, a classic Arizona brewery vibe.",
            image: img("four-peaks.jpg"),
            food: [
              { name: "Veggie nachos", image: img("veggie-nachos.jpg") },
              { name: "Brew flight", image: img("beer-flight.jpg") },
            ],
          },
        ],
      },
    ],
  },
  {
    date: "May 13",
    weekday: "Wednesday",
    dateISO: "2026-05-13",
    headline: "Outlet day.",
    emoji: "🌤",
    weather: { high: 97, low: 72, icon: "cloud-sun" },
    paths: [
      {
        id: "default",
        title: "Outlets",
        items: [
          {
            time: "11:00 AM",
            label: "Shopping",
            name: "Arizona Mills",
            description: "Indoor outlets — AC, food court, hit the big stores.",
            image: img("outlets.jpg"),
          },
          {
            time: "3:00 PM",
            label: "Shopping",
            name: "Premium Outlets Chandler",
            description: "Designer deals — round two.",
            image: img("outlets.jpg"),
          },
        ],
      },
    ],
  },
  {
    date: "May 14",
    weekday: "Thursday",
    dateISO: "2026-05-14",
    headline: "Ceremony 2.",
    emoji: "🎓",
    weather: { high: 95, low: 70, icon: "sun" },
    paths: [
      {
        id: "default",
        title: "Ceremony night",
        items: [
          {
            time: "6:30 PM",
            label: "Arrive",
            name: "Ceremony venue",
            description: "Round two, slightly less nervous this time.",
          },
          {
            time: "7:30 PM",
            label: "Ceremony",
            name: "Graduation Ceremony 2",
            description: "Officially done.",
            highlight: true,
          },
          {
            time: "11:00 PM",
            label: "Late dinner",
            name: "Eureka or Blanco",
            description: "Whichever one we didn't hit Monday.",
            image: img("blanco-tacos.jpg"),
            food: [
              { name: "Chicken tacos", image: img("chicken-tacos.jpg") },
              { name: "Fried chicken", image: img("fried-chicken.jpg") },
            ],
          },
        ],
      },
    ],
  },
  {
    date: "May 15",
    weekday: "Friday",
    dateISO: "2026-05-15",
    headline: "Go with the flow.",
    emoji: "☀️",
    weather: { high: 98, low: 74, icon: "sun" },
    paths: [
      {
        id: "default",
        title: "Open day",
        tagline: "Last day — keep it loose. Vibes only.",
        items: [
          {
            time: "TBD",
            label: "Flex",
            name: "Open day",
            description:
              "Brunch, pool, one last Old Town loop, or whatever the week leaves us wanting.",
            image: img("old-town-4.jpg"),
          },
        ],
      },
    ],
  },
];
