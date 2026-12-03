export type Brand = {
  id: string;
  name: string;
  instagramPost?: `https://www.instagram.com/p/${string}/`;
  instagramProfile?: `https://www.instagram.com/${string}/`;
  poster: `/brands/images/${string}`;
  video?: `/videos/${string}`;
  objectPosition?: string;
  enabled: boolean;
};

/** Central source for the order, locally hosted media, and original public posts. */
export const brands: readonly Brand[] = [
  {
    id: "acho-chic",
    name: "Acho Chic",
    instagramPost: "https://www.instagram.com/p/Dav1TGSBgtC/",
    poster: "/brands/images/acho-chic-niah.webp",
    video: "/videos/acho-chic.mp4",
    enabled: true,
  },
  {
    id: "be-unique-beauty",
    name: "Be Unique Beauty",
    instagramPost: "https://www.instagram.com/p/DfhnUbkRQjd/",
    poster: "/brands/images/be-unique.webp",
    video: "/videos/be_unique.mp4",
    enabled: true,
  },
  {
    id: "beetoop",
    name: "Beetoop",
    instagramPost: "https://www.instagram.com/p/DgLwE5BDodo/",
    poster: "/brands/images/beetop.webp",
    video: "/videos/beetoop.mp4",
    enabled: true,
  },
  {
    id: "luvara",
    name: "Luvara",
    instagramPost: "https://www.instagram.com/p/DexvMVDsbKz/",
    poster: "/brands/images/luvara.webp",
    video: "/videos/luvara.mp4",
    enabled: true,
  },
  {
    id: "terzzar",
    name: "Terzzar",
    instagramPost: "https://www.instagram.com/p/DgF0GVTx8Gx/",
    poster: "/brands/images/terzzar.webp",
    video: "/videos/terzzar.mp4",
    enabled: true,
  },
];
