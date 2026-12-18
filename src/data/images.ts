// Demo photography. Every image is a free-licence stock photo from Unsplash
// (Unsplash Licence: free to use, no permission needed). Credits are shown on the
// /credits page. Replace these with real production stills when they exist.

export type StillKey =
  | "interior"
  | "sunset"
  | "slate"
  | "corridor"
  | "crew"
  | "dance"
  | "coast"
  | "rooftop"
  | "camera"
  | "projector"
  | "theatre"
  | "clapper"
  | "city"
  | "portrait";

export interface StockCredit {
  key: StillKey;
  photographer: string;
  source: "Unsplash" | "Pexels";
  url: string;
}

const path = (key: StillKey) => `/images/stills/${key}.webp`;

export const stills = {
  interior: path("interior"),
  sunset: path("sunset"),
  slate: path("slate"),
  corridor: path("corridor"),
  crew: path("crew"),
  dance: path("dance"),
  coast: path("coast"),
  rooftop: path("rooftop"),
  camera: path("camera"),
  projector: path("projector"),
  theatre: path("theatre"),
  clapper: path("clapper"),
  city: path("city"),
  portrait: path("portrait"),
} satisfies Record<StillKey, string>;

/** The 960px-wide version of a still, for thumbnails and small cards. */
export function thumb(src: string) {
  return src.endsWith(".webp") ? src.replace(/\.webp$/, "-960.webp") : src;
}

/** srcSet + sizes for a still shown at the given CSS width. */
export function responsive(src: string, sizes = "100vw") {
  return { src, srcSet: `${thumb(src)} 960w, ${src} 1920w`, sizes };
}

export const credits: StockCredit[] = [
  {
    key: "interior",
    photographer: "Andrii Solok",
    source: "Unsplash",
    url: "https://unsplash.com/photos/two-people-sit-at-a-dimly-lit-bar-at-night-Oe2k7a0_4kU",
  },
  {
    key: "sunset",
    photographer: "Gilberto Parada",
    source: "Unsplash",
    url: "https://unsplash.com/photos/2_0yendZrko",
  },
  {
    key: "slate",
    photographer: "Kent Chin",
    source: "Unsplash",
    url: "https://unsplash.com/photos/person-looking-out-a-rainy-window-at-trees-cB_U9mN0xW4",
  },
  {
    key: "corridor",
    photographer: "Tuğçe Açıkyürek",
    source: "Unsplash",
    url: "https://unsplash.com/photos/a-dimly-lit-hallway-in-a-hotel-at-night-MVmPsDnYH2A",
  },
  {
    key: "crew",
    photographer: "Tri Vo",
    source: "Unsplash",
    url: "https://unsplash.com/photos/three-people-working-with-a-camera-on-a-film-set-MyZm-hMoqLI",
  },
  {
    key: "dance",
    photographer: "Preillumination SeTh",
    source: "Unsplash",
    url: "https://unsplash.com/photos/couple-dancing-tango-in-dimly-lit-room-EibYTn0DhDg",
  },
  {
    key: "coast",
    photographer: "Luise and Nic",
    source: "Unsplash",
    url: "https://unsplash.com/photos/rocky-cliff-overlooking-ocean-G9NeEmRCyqI",
  },
  {
    key: "rooftop",
    photographer: "Ryan Liu",
    source: "Unsplash",
    url: "https://unsplash.com/photos/rooftop-bar-at-night-with-neon-lights-FrLPeW1urbQ",
  },
  {
    key: "camera",
    photographer: "Levi Stute",
    source: "Unsplash",
    url: "https://unsplash.com/photos/a-close-up-of-a-camera-in-the-dark-3Tf_b4BvEKc",
  },
  {
    key: "projector",
    photographer: "Jeremy Yap",
    source: "Unsplash",
    url: "https://unsplash.com/photos/turned-on-projector-J39X2xX_8CQ",
  },
  {
    key: "theatre",
    photographer: "Erda Huang",
    source: "Unsplash",
    url: "https://unsplash.com/photos/empty-red-cinema-seats-in-theater-rPwcQk7v-Yo",
  },
  {
    key: "clapper",
    photographer: "Jakob Owens",
    source: "Unsplash",
    url: "https://unsplash.com/photos/CiUR8zISX60",
  },
  {
    key: "city",
    photographer: "Intrepid",
    source: "Unsplash",
    url: "https://unsplash.com/photos/people-walk-down-a-wet-neon-lit-city-street-at-night-6GRL8viFTwo",
  },
  {
    key: "portrait",
    photographer: "lhon karwan",
    source: "Unsplash",
    url: "https://unsplash.com/photos/woman-in-dark-jacket-under-light-b1FrQVPyIhQ",
  },
];
