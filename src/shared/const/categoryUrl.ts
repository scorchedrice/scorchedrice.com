export const categories = ["전체", "개발", "프로젝트", "일상", "창업"] as const;
export type CategoryType = typeof categories[number];

const slugs = {
  개발: "develop",
  프로젝트: "project",
  일상: "daily",
  창업: "startup",
};

export function categoryPageUrl(category: CategoryType, page: number) {
  if (category === "전체") return page === 1 ? "/" : `/page/${page}`;
  return `/category/${slugs[category]}/page/${page}`;
}
