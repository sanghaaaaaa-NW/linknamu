"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { Link } from "@/lib/links";

type LinkListProps = {
  links: Link[];
};

// 클릭은 페이지 이동과 동시에 일어나므로, 이동해도 요청이 끊기지 않는 sendBeacon을 우선 씁니다.
function recordClick(id: string) {
  const body = JSON.stringify({ id });
  const sent =
    typeof navigator.sendBeacon === "function" &&
    navigator.sendBeacon("/api/clicks", new Blob([body], { type: "application/json" }));
  if (!sent) {
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  }
}

export default function LinkList({ links }: LinkListProps) {
  // 데이터를 받기 전에는 모두 0회로 보여 줍니다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Record<string, number> | null) => {
        if (!data) return;
        // 응답이 오기 전에 누른 클릭(+1)이 덮어써지지 않도록 더 큰 값을 남깁니다.
        setCounts((prev) => {
          const next = { ...data };
          for (const [id, n] of Object.entries(prev)) next[id] = Math.max(next[id] ?? 0, n);
          return next;
        });
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const handleClick = (id: string) => {
    recordClick(id);
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  return (
    <ul className="mt-11 flex w-full flex-col gap-3.5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            clickCount={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
