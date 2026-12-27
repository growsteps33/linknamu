import type { Profile } from "@/types/profile";

// 예시 데이터입니다. 내 정보로 바꿔 쓰세요.
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  avatarUrl: "/avatar.svg",
  links: [
    {
      id: "blog",
      title: "블로그",
      url: "https://example.com/blog",
      description: "배운 것을 기록하는 곳",
      emoji: "✍️",
    },
    {
      id: "youtube",
      title: "유튜브",
      url: "https://example.com/youtube",
      description: "짧은 강의 영상",
      emoji: "🎬",
    },
    {
      id: "instagram",
      title: "인스타그램",
      url: "https://example.com/instagram",
      emoji: "📷",
    },
    {
      id: "github",
      title: "GitHub",
      url: "https://example.com/github",
      description: "만든 프로젝트 모음",
      emoji: "💻",
    },
    {
      id: "email",
      title: "이메일 보내기",
      url: "mailto:hello@example.com",
      emoji: "✉️",
    },
  ],
};
