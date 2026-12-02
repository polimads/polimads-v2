export type Brand = {
  id: string;
  name: string;
  mediaType: "instagram" | "video";
  instagramPost?: `https://www.instagram.com/p/${string}/`;
  logo?: `/brands/logos/${string}`;
  image?: `/brands/images/${string}`;
  poster?: `/brands/images/${string}`;
  video?: `/brands/videos/${string}`;
  objectPosition?: string;
  website?: string;
  enabled: boolean;
};

const posts = [
  ["loja-tres-marias", "Loja Três Marias", "DdCAexAu6PE", "tres-marias"],
  ["acho-chic-e-niah", "Acho Chic e Niah", "Dav1TGSBgtC", "acho-chic-niah"],
  ["beetop", "Beetop", "DgLwE5BDodo", "beetop"],
  ["be-unique-beauty", "Be Unique Beauty", "DfhnUbkRQjd", "be-unique"],
  ["terzzar", "Terzzar", "DgF0GVTx8Gx", "terzzar"],
  ["luvara", "Luvara", "DexvMVDsbKz", "luvara"],
] as const;

export const brands: readonly Brand[] = posts.map(([id, name, shortcode, cover], index) => ({
  id,
  name,
  mediaType: "instagram",
  instagramPost: `https://www.instagram.com/p/${shortcode}/`,
  video: `/brands/videos/marca-0${index + 1}.mp4`,
  poster: `/brands/images/${cover}.webp`,
  enabled: true,
}));
