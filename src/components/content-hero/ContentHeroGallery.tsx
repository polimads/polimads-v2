import { existsSync } from "node:fs";
import { join } from "node:path";
import { ContentHeroArtwork } from "./ContentHeroArtwork";
import { ContentHeroFilm } from "./ContentHeroFilm";
import { contentHeroMedia } from "./contentHeroMedia";

function publicAsset(path: string) {
  return existsSync(join(process.cwd(), "public", path)) ? path : undefined;
}

const media = contentHeroMedia.map((item) => ({
  ...item,
  image: publicAsset(item.image),
  video: publicAsset(item.video),
}));

export function ContentHeroGallery() {
  return (
    <div className="grid grid-cols-3 items-start gap-2.5 sm:gap-3 lg:gap-4">
      {media.map(({ id, name, alt, image, video }, index) => (
        <figure key={id} className={index === 1 ? "min-w-0" : "mt-2.5 min-w-0 sm:mt-4 lg:mt-6"}>
          <ContentHeroFilm image={image} video={video} description={alt}>
            <ContentHeroArtwork subject={id} />
          </ContentHeroFilm>
          <figcaption className="mt-2 text-center text-[0.6875rem] leading-tight font-medium text-muted sm:text-xs">{name}</figcaption>
        </figure>
      ))}
    </div>
  );
}
