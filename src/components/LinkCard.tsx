import type { LinkItem } from "@/types/profile";

type LinkCardProps = {
  link: LinkItem;
};

export default function LinkCard({ link }: LinkCardProps) {
  const isExternal = link.url.startsWith("http");

  return (
    <a
      href={link.url}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex min-h-16 items-center gap-4 rounded-2xl bg-cream px-5 py-3 text-forest shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-leaf active:translate-y-0"
    >
      {link.emoji && (
        <span aria-hidden className="text-2xl">
          {link.emoji}
        </span>
      )}
      <span className="flex flex-1 flex-col">
        <span className="font-semibold">{link.title}</span>
        {link.description && (
          <span className="text-sm text-forest/70">{link.description}</span>
        )}
      </span>
      <span aria-hidden className="text-forest/40 transition group-hover:translate-x-1 group-hover:text-forest">
        →
      </span>
    </a>
  );
}
