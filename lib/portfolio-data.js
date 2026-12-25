// 포트폴리오 탭 통합 데이터.
// 위 3D 회랑 · 아래 웹사이트 → 3D 쇼룸 마퀴 · 자세히보기 목록이 모두 이 파일 하나를 본다.
// 기존 lib/portfolio.js(PORTFOLIO) · lib/showrooms.js(SHOWROOMS)의 자료를 한 작품씩 고유하게 펼쳐
// 같은 작품이 두 번 나오지 않게 한다.
import { PORTFOLIO } from "./portfolio";
import { SHOWROOMS } from "./showrooms";

const P = Object.fromEntries(PORTFOLIO.map((p) => [p.id, p]));

// ── 웹사이트 ──────────────────────────────────────────
const WEB_IDS = ["laellab", "shabu74", "alfs", "enzyme-world", "aivo", "shortform-aam"];

export const WEBSITE_WORKS = WEB_IDS.map((id) => ({
  key: id,
  cat: "web",
  title: P[id].title,
  tag: P[id].tag,
  img: P[id].images[0],
  images: P[id].images,
  who: P[id].who,
  features: P[id].features,
  youCanBuild: P[id].youCanBuild,
  liveUrl: P[id].liveUrl,
}));

// ── 3D 쇼룸 ───────────────────────────────────────────
export const SHOWROOM_WORKS = SHOWROOMS.map((s, i) => ({
  key: `showroom-${i}`,
  cat: "showroom",
  title: s.name,
  en: s.en,
  tag: s.tag,
  desc: s.desc,
  img: s.img,
  images: [s.img],
  liveUrl: s.url,
}));

// 화면에 보이는 순서: 웹사이트 → 3D 쇼룸 (고정)
export const PORTFOLIO_SECTIONS = [
  {
    key: "web",
    id: "website-portfolio",
    label: "Website & App",
    title: "웹사이트",
    desc: "브랜드 사이트·커머스·업무 앱까지, 실제로 운영 중인 웹사이트 작업물입니다.",
    hoverText: "자세히 보기",
    items: WEBSITE_WORKS,
  },
  {
    key: "showroom",
    id: "showroom-3d",
    label: "3D Virtual Showroom",
    title: "3D 쇼룸",
    desc: "매장과 공간을 그대로 옮긴 3D 쇼룸입니다. 링크를 누르면 설치 없이 브라우저에서 바로 열립니다.",
    hoverText: "쇼룸 보기",
    items: SHOWROOM_WORKS,
  },
];

// 상단 3D 회랑에 흐르는 전체 작품 (웹사이트 → 3D 쇼룸 순, 중복 없음 = 14점)
export const ALL_WORKS = PORTFOLIO_SECTIONS.flatMap((s) => s.items);

export const CATEGORY_LABEL = {
  web: "웹사이트",
  showroom: "3D 쇼룸",
};
