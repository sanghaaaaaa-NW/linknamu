type LinkCardProps = {
  title: string;
  url: string;
};

export default function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      className="flex min-h-14 w-full items-center justify-center rounded-2xl border border-zinc-300 bg-white px-5 py-4 text-base font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 dark:border-zinc-700 dark:bg-zinc-900"
    >
      {title}
    </a>
  );
}
