// 포트폴리오 탭 통합 데이터.
// 위 3D 회랑 · 아래 영상 → 웹사이트 → 3D 쇼룸 마퀴 · 자세히보기 목록이 모두 이 파일 하나를 본다.
// 기존 lib/portfolio.js(PORTFOLIO) · lib/showrooms.js(SHOWROOMS)의 자료를 한 작품씩 고유하게 펼쳐
// 같은 작품이 두 번 나오지 않게 한다.
import { PORTFOLIO } from "./portfolio";
import { SHOWROOMS } from "./showrooms";

const P = Object.fromEntries(PORTFOLIO.map((p) => [p.id, p]));

// ── 영상 ──────────────────────────────────────────────
// 저장소에 실제로 담긴 영상 전량 (유튜브 재생 가능한 작품 + 브랜드 필름)
export const FILM_WORKS = [
  {
    key: "film-malice",
    cat: "film",
    title: "《malice in eyes》",
    tag: "뮤직비디오",
    meta: "2026 金電光 뮤직비디오 공모전 본선 · 촬영감독",
    desc: "2026 金電光 뮤직비디오 공모전 본선에 오른 뮤직비디오로, 촬영감독으로 참여했습니다.",
    img: "/shots/film-malice.jpg",
    youtubeId: "GteUuV1ZAFU",
  },
  {
    key: "film-oum",
    cat: "film",
    title: "〈月牙灣〉 중한 이중언어 LIVE",
    tag: "라이브 영상",
    meta: "한국 채널 〈OUMU〉 대만 현장 시리즈 · 촬영감독",
    desc: "한국 채널 〈OUMU〉의 대만 현장 시리즈로, 중한 이중언어 라이브 무대를 촬영했습니다.",
    img: "/shots/film-oum.jpg",
    youtubeId: "F-CX5h_Gndc",
  },
  {
    key: "film-nccu",
    cat: "film",
    title: "Our Life at NCCU",
    tag: "브랜드 필름",
    meta: "정치대 국제처 공모 1위 · 감독·촬영",
    desc: "정치대 국제처 공모에서 1위를 차지한 작품으로, 감독과 촬영을 맡았습니다.",
    img: "/shots/film-nccu.jpg",
    youtubeId: "M8XbYZ8F2CI",
  },
  {
    key: "film-etti",
    cat: "film",
    title: "〈할 말이 많은데〉 Etti [MV]",
    tag: "뮤직비디오",
    meta: "뮤직비디오 · 감독",
    desc: "Etti의 〈할 말이 많은데〉 뮤직비디오로, 연출을 맡았습니다.",
    img: "/shots/film-etti.jpg",
    youtubeId: "_DY5pLChqmM",
  },
  {
    key: "film-oryun",
    cat: "film",
    title: P["oryun-mineral"].title,
    tag: "브랜드 필름 · 유튜브",
    meta: "유튜브에 올린 12분 분량의 제품 라인업 영상",
    desc: P["oryun-mineral"].features.join(" · "),
    img: P["oryun-mineral"].images[0],
    images: P["oryun-mineral"].images,
    who: P["oryun-mineral"].who,
    features: P["oryun-mineral"].features,
    youCanBuild: P["oryun-mineral"].youCanBuild,
    youtubeId: "s4NerJjxdKs",
  },
];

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

// 화면에 보이는 순서: 영상 → 웹사이트 → 3D 쇼룸 (고정)
export const PORTFOLIO_SECTIONS = [
  {
    key: "film",
    id: "film-portfolio",
    label: "Video Production",
    title: "영상 제작",
    desc: "웹사이트에 올릴 한 편의 영상부터 뮤직비디오·브랜드 필름까지, 직접 찍고 편집한 영상 작업물입니다.",
    hoverText: "영상 재생",
    moreHref: "https://ianko.vercel.app/",
    moreText: "영상 포트폴리오 13편 전체 보기 ↗",
    note: "* 저장소에 담긴 영상 5편을 바로 재생할 수 있고, 나머지 작품은 위 링크에서 이어서 볼 수 있습니다.",
    items: FILM_WORKS,
  },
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

// 상단 3D 회랑에 흐르는 전체 작품 (영상 → 웹사이트 → 3D 쇼룸 순, 중복 없음)
export const ALL_WORKS = PORTFOLIO_SECTIONS.flatMap((s) => s.items);

export const CATEGORY_LABEL = {
  film: "영상",
  web: "웹사이트",
  showroom: "3D 쇼룸",
};
