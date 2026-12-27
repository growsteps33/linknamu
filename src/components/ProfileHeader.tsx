import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  avatarUrl: string;
};

export default function ProfileHeader({ name, bio, avatarUrl }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={avatarUrl}
        alt={`${name} 프로필 사진`}
        width={144}
        height={144}
        priority
        className="h-32 w-32 rounded-full border-4 border-cream object-cover shadow-md sm:h-36 sm:w-36"
      />
      <h1 className="mt-4 text-2xl font-bold sm:text-3xl tracking-tight text-cream">{name}</h1>
      <p className="mt-2 max-w-xs text-base sm:text-lg leading-relaxed text-cream/80">{bio}</p>
    </header>
  );
}
