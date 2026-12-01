import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";

const profile = {
  name: "Aiden_H",
  bio: "737 조종사, 요즘에는 AI 개발에 관심이 많아요",
  imageSrc: "/profile-v2.jpg",
};

const links = [
  { id: "github", title: "👨🏻‍💻 깃허브", url: "https://github.com/sanghaaaaaa-NW" },
  {
    id: "linkedin",
    title: "🔗 링크드인",
    url: "https://www.linkedin.com/in/aiden-undefined-1b0756248/",
  },
  { id: "email", title: "📧 이메일", url: "mailto:sanghaaaaaa@gmail.com" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-7 pt-16 pb-20 sm:pt-24">
      <ProfileHeader {...profile} />
      <ul className="mt-11 flex w-full flex-col gap-3.5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard title={link.title} url={link.url} />
          </li>
        ))}
      </ul>
    </main>
  );
}
