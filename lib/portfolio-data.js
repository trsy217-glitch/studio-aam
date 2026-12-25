// 포트폴리오 탭 통합 데이터.
// 위 3D 회랑 · 아래 영상 → 웹사이트 → 3D 쇼룸 마퀴 · 자세히보기 목록이 모두 이 파일 하나를 본다.
// 기존 lib/portfolio.js(PORTFOLIO) · lib/showrooms.js(SHOWROOMS)의 자료를 한 작품씩 고유하게 펼쳐
// 같은 작품이 두 번 나오지 않게 한다.
import { PORTFOLIO } from "./portfolio";
import { SHOWROOMS } from "./showrooms";

const P = Object.fromEntries(PORTFOLIO.map((p) => [p.id, p]));

// ── 영상 ──────────────────────────────────────────────
// ianko.vercel.app에서 확인한 영상 포트폴리오 13편 전량 + 오륜미네랄 브랜드 필름 1편 = 총 14편
// (12편은 유튜브 재생, 〈門外漢〉 1편은 구글 드라이브 재생)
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
    key: "film-qiqiu",
    cat: "film",
    title: "球球星球｜母女關係 × 家庭課題 × 社會結構",
    tag: "YouTube 영상",
    meta: "대만 유튜브 채널 〈醍醐WAY〉 · 촬영·편집",
    desc: "대만 유튜브 채널 〈醍醐WAY〉에서 촬영 및 편집으로 참여했습니다.",
    img: "/shots/film-qiqiu.jpg",
    youtubeId: "4buJLmSz2js",
  },
  {
    key: "film-better-me",
    cat: "film",
    title: "學姊 Better Me｜心理成長 × 高敏感 × 女性精進",
    tag: "YouTube 영상",
    meta: "대만 유튜브 채널 〈醍醐WAY〉 · 촬영·편집",
    desc: "대만 유튜브 채널 〈醍醐WAY〉에서 촬영 및 편집자로 참여했습니다.",
    img: "/shots/film-better-me.jpg",
    youtubeId: "3rUjy4T5ASc",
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
    key: "film-next-dawn",
    cat: "film",
    title: "韓語版｜下一個天亮 (다음 날이 밝을 때) · 金琳 SPECIAL CONCERT",
    tag: "콘서트 영상",
    meta: "한국 채널 〈OUMU〉 · 金琳 SPECIAL CONCERT 「金盞花」 · 촬영감독",
    desc: "金琳 SPECIAL CONCERT 「金盞花」 콘서트에서 촬영감독으로 참여했습니다.",
    img: "/shots/film-next-dawn.jpg",
    youtubeId: "R7WuJ2gBVCE",
  },
  {
    key: "film-yume",
    cat: "film",
    title: "《思念之雨》 Yu&Me",
    tag: "단편영화",
    meta: "국립정치대학 석사반 단편영화 · 촬영",
    desc: "국립정치대학 석사반 단편영화 〈Yu&Me〉에 촬영으로 참여했습니다.",
    img: "/shots/film-yume.jpg",
    youtubeId: "ownp1HVSc8g",
  },
  {
    key: "film-oum-bilingual",
    cat: "film",
    title: "真的很不一樣嗎？熱門中文歌曲中韓雙語唱法差別 · 金琳 x 琳誼",
    tag: "YouTube 영상",
    meta: "한국 채널 〈OUMU〉 · 연출",
    desc: "한국 채널 〈OUMU〉 영상에서 연출로 참여했습니다.",
    img: "/shots/film-oum-bilingual.jpg",
    youtubeId: "N1TNyaZ-tDA",
  },
  {
    key: "film-why-lie",
    cat: "film",
    title: "中韓合唱 丁噹 x 金琳《你為什麼說謊》",
    tag: "버스킹 영상",
    meta: "한국 채널 〈OUMU〉 먀오리편 버스킹 · 촬영감독",
    desc: "한국 채널 〈OUMU〉 먀오리편 버스킹 전 시리즈의 촬영감독으로 참여했습니다.",
    img: "/shots/film-why-lie.jpg",
    youtubeId: "h77UFFI8L0g",
  },
  {
    key: "film-geshan",
    cat: "film",
    title: "2025 국립정치대학 졸업작품 《擱淺》",
    tag: "단편영화",
    meta: "2025 국립정치대학 졸업작품 · 촬영감독",
    desc: "2025 국립정치대학 졸업작품 〈擱淺〉에 촬영감독으로 참여했습니다.",
    img: "/shots/film-geshan.jpg",
    youtubeId: "a3ie2ZZbQYk",
  },
  {
    key: "film-menwaihan",
    cat: "film",
    title: "2023 국립정치대학 단편영화 《門外漢》",
    tag: "단편영화",
    meta: "2023 국립정치대학 단편영화 · 촬영감독",
    desc: "2023 국립정치대학 단편영화 〈門外漢〉에 촬영감독으로 참여했습니다.",
    img: "/shots/film-menwaihan.jpg",
    driveId: "17xdk-m2BPofVIqIN2m3xopS08JsyPl5E",
    driveUrl: "https://drive.google.com/file/d/17xdk-m2BPofVIqIN2m3xopS08JsyPl5E/view?usp=sharing",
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
    key: "film-nccudc27",
    cat: "film",
    title: "NCCUDC27 Concept Video",
    tag: "홍보 영상",
    meta: "2021 국립정치대학 댄스동아리 홍보영상 · 촬영",
    desc: "2021 국립정치대학 댄스동아리 홍보영상 촬영으로 참여했습니다.",
    img: "/shots/film-nccudc27.jpg",
    youtubeId: "_45GTUfConw",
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
    title: "영상 제작 (PD 개인 이력)",
    desc: "웹사이트에 올릴 한 편의 영상부터 뮤직비디오·단편영화·브랜드 필름까지, 직접 찍고 편집한 영상 작업물입니다.",
    hoverText: "영상 재생",
    moreHref: "https://ianko.vercel.app/",
    moreText: "영상 포트폴리오 원본 페이지 ↗",
    note: "* 영상 전체를 이 사이트에서 바로 볼 수 있습니다. 〈門外漢〉 1편은 구글 드라이브에서 재생됩니다.",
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
