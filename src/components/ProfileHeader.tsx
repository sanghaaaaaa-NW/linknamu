import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageSrc: string;
};

export default function ProfileHeader({ name, bio, imageSrc }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={imageSrc}
        alt={`${name} 프로필 사진`}
        width={128}
        height={128}
        loading="eager"
        className="size-28 rounded-full object-cover ring-2 ring-zinc-200 sm:size-32 dark:ring-zinc-700"
      />
      <h1 className="mt-5 text-2xl font-semibold tracking-tight">{name}</h1>
      <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">{bio}</p>
    </header>
  );
}
