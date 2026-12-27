import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center gap-8 px-4 pt-12 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-20">
      <ProfileHeader name={profile.name} bio={profile.bio} avatarUrl={profile.avatarUrl} />
      <LinkList links={profile.links} />
      <footer className="mt-auto pt-6 text-xs text-cream/50">링크나무 🌳</footer>
    </main>
  );
}
