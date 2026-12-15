import Image from 'next/image';

const photos = {
  softwareTeam: {
    file: 'botswana-software-team',
    description: 'Batswana software professionals reviewing an application in a Gaborone studio.',
  },
  advisoryMeeting: {
    file: 'botswana-advisory-meeting',
    description: 'Two Batswana technology professionals discussing a workflow in a Gaborone office.',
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
          width={1280}
          height={960}
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? 'eager' : 'lazy'}
          className="aspect-[4/3] w-full rounded-2xl object-cover shadow-soft"
        />
      </picture>
      <figcaption className={`mt-2 text-xs leading-5 ${dark ? 'text-white/80' : 'text-muted'}`}>
        AI-generated illustration
      </figcaption>
    </figure>
  );
}
