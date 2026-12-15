import Image from 'next/image';

const photos = {
  cbd: {
    file: 'gaborone-cbd',
    description: 'Gaborone’s central business district and the surrounding city',
    caption: 'Central Business District, Gaborone',
    width: 1280,
    height: 720,
    source: 'https://commons.wikimedia.org/wiki/File:Gaborone,_Botswana_New_Development_CBD.jpg',
    author: 'Jota @ BRAZIL',
    licence: 'Public Domain Mark',
    licenceUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
  },
  mainMall: {
    file: 'gaborone-main-mall',
    description: 'A sunny pedestrian walkway between shops in Gaborone’s Main Mall',
    caption: 'Main Mall, Gaborone',
    width: 1280,
    height: 960,
    source: 'https://commons.wikimedia.org/wiki/File:Gaborone_Main_Mall_20200211.jpg',
    author: 'CNJerem',
    licence: 'CC BY 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
} as const;

export function BotswanaPhoto({
  photo,
  priority = false,
  dark = false,
}: {
  photo: keyof typeof photos;
  priority?: boolean;
  dark?: boolean;
}) {
  const image = photos[photo];
  const sizes = '(min-width: 1200px) 490px, (min-width: 1024px) 44vw, 100vw';

  return (
    <figure>
      <picture>
        <source
          srcSet={`/images/company/${image.file}-640.webp 640w, /images/company/${image.file}-1280.webp 1280w`}
          sizes={sizes}
        />
        <Image
          src={`/images/company/${image.file}-1280.webp`}
          alt={image.description}
          width={image.width}
          height={image.height}
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? 'eager' : 'lazy'}
          className="aspect-[4/3] w-full rounded-2xl object-cover shadow-soft"
        />
      </picture>
      <figcaption className={`mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs leading-5 ${dark ? 'text-white/85' : 'text-muted'}`}>
        <span className="font-semibold">{image.caption}</span>
        <span>
          <a className="underline" href={image.source}>{image.author}</a>
          {' · '}
          <a className="underline" href={image.licenceUrl}>{image.licence}</a>
          {' · Resized and cropped'}
        </span>
      </figcaption>
    </figure>
  );
}
