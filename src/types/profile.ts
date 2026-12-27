export type LinkItem = {
  /** 클릭 수를 저장할 때 쓰는 고유 값 */
  id: string;
  title: string;
  url: string;
  description?: string;
  emoji?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 경로 또는 허용된 외부 이미지 주소 */
  avatarUrl: string;
  links: LinkItem[];
};
