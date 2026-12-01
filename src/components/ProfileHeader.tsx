import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageSrc: string;
};

export default function ProfileHeader({ name, bio, imageSrc }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 톤의 부드러운 그림자로 살짝 떠 보이게 */}
      <div className="rounded-full bg-white p-1 shadow-[0_12px_32px_-8px_rgb(0_0_0/0.25),0_2px_6px_rgb(0_0_0/0.08)] ring-1 ring-white dark:bg-white/10 dark:shadow-[0_12px_32px_-8px_rgb(0_0_0/0.6)] dark:ring-white/10">
        <Image
          src={imageSrc}
          alt={`${name} 프로필 사진`}
          width={128}
          height={128}
          loading="eager"
          className="size-24 rounded-full object-cover sm:size-28"
        />
      </div>
      <h1 className="mt-6 text-[1.375rem] font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-xs text-[0.9375rem] leading-relaxed text-muted">{bio}</p>
    </header>
  );
}
