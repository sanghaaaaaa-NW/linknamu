export type Link = {
  id: string;
  title: string;
  url: string;
};

export const profile = {
  name: "Aiden_H",
  bio: "737 조종사, 요즘에는 AI 개발에 관심이 많아요",
  imageSrc: "/myview.jpg",
};

export const links: Link[] = [
  { id: "github", title: "👨🏻‍💻 깃허브", url: "https://github.com/sanghaaaaaa-NW" },
  {
    id: "linkedin",
    title: "🔗 링크드인",
    url: "https://www.linkedin.com/in/aiden-undefined-1b0756248/",
  },
  { id: "email", title: "📧 이메일", url: "mailto:sanghaaaaaa@gmail.com" },
];

export const linkIds = new Set(links.map((link) => link.id));
