import Image from 'next/image';

const photos = {
  softwareTeam: { file: 'botswana-software-team', description: 'Illustrative scene of software professionals collaborating.' },
  advisoryMeeting: { file: 'botswana-advisory-meeting', description: 'Illustrative scene of a technology advisory discussion.' },
  collaboration: { file: 'botswana-collaboration', description: 'Illustrative scene of technology specialists discussing a project in a Botswana office setting.' },
} as const;

export function BotswanaPhoto({ photo, priority = false }: { photo: keyof typeof photos; priority?: boolean }) {
  const image = photos[photo];
  return (
    <picture className="block">
      <source srcSet={`/images/company/${image.file}-640.webp 640w, /images/company/${image.file}-1280.webp 1280w`} sizes="(min-width: 1024px) 44vw, 100vw" />
      <Image src={`/images/company/${image.file}-1280.webp`} alt={image.description} width={1280} height={960}
        fetchPriority={priority ? 'high' : undefined} loading={priority ? 'eager' : 'lazy'}
        className="aspect-[4/3] w-full rounded-2xl object-cover shadow-soft" />
    </picture>
  );
}
