type LinkCardProps = {
  title: string;
  url: string;
};

export default function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      className="flex min-h-15 w-full items-center justify-center rounded-3xl border border-white bg-white/80 px-6 py-4 text-[0.9375rem] font-semibold shadow-[0_4px_20px_-6px_rgb(0_0_0/0.14),inset_0_1px_0_rgb(255_255_255/0.9)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/95 hover:shadow-[0_8px_24px_-8px_rgb(0_0_0/0.2),inset_0_1px_0_rgb(255_255_255/0.9)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 active:translate-y-0 active:bg-white/90 dark:border-white/10 dark:bg-white/[0.08] dark:shadow-[0_4px_20px_-6px_rgb(0_0_0/0.5),inset_0_1px_0_rgb(255_255_255/0.06)] dark:hover:bg-white/[0.13]"
    >
      {title}
    </a>
  );
}
