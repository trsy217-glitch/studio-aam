// 작업물 데이터. 실제 운영 중인 사이트를 직접 캡처해 public/shots/ 에 넣었다.
//
// images : 2~4컷 (메인 화면 / 핵심 기능 / 업무 화면)
// who    : 누가 쓰는가 — 한 줄
// features: 어떤 기능이 들어갔나 — 3개, 기술용어 없이
// youCanBuild : 이걸로 당신은 무엇을 만들 수 있나 — 한 줄 (전환 문장)
// liveUrl : 실제 사이트 주소 (비어 있으면 상세창에 버튼이 나오지 않는다)

export const PORTFOLIO = [
  {
    id: "wakekorea3d",
    title: "웨이크코리아 3D 웰니스 공간 & AI 도슨트",
    tag: "3D 쇼룸 · 웰니스 · AI 도슨트",
    images: [
      "/shots/wakekorea3d-01.jpg",
      "/shots/wakekorea3d-02.jpg",
      "/shots/wakekorea3d-03.jpg",
      "/shots/wakekorea3d-04.jpg",
    ],
    who: "웰니스·뷰티 브랜드 웨이크코리아(와인코리아)의 고객과 신규 회원",
    features: [
      "호수 위 오크통 건물의 문이 열리는 오프닝에서 브랜드 갤러리로 이어지는 입장",
      "브랜드 갤러리에서 웰니스 제품 쇼룸(건강식품관·뷰티관 WAYXEL), 비즈니스 아카데미, 비움 프로그램(숲속 건식 사우나 리트리트)으로 이동",
      "웰니스 제품 쇼룸에서 제품을 360도로 돌려 보고 눌러서 살펴보기, 상단 공식몰 바로가기",
      "한국어·영어·일본어·중국어(대만) 4개국어 AI 도슨트 '마니'가 음성 질문으로 설명",
    ],
    youCanBuild: "매장이나 공장에 오지 않아도, 4개국어 안내자와 함께 브랜드·제품·공간을 24시간 보여 주는 3D 쇼룸을 만들 수 있습니다.",
    liveUrl: "https://wakekorea.vercel.app/",
  },
  {
    id: "alfs-street",
    title: "알프스 스트리트 3D 쇼룸 거리",
    tag: "3D 거리 · 쇼룸 · 파트너 입점",
    images: [
      "/shots/alfsstreet-01.jpg",
      "/shots/alfsstreet-02.jpg",
      "/shots/alfsstreet-03.jpg",
    ],
    who: "알프스 플래그십과 파트너 매장(힐링온·테르엔 송도·뉴욕데이앤나이트)을 한 거리로 묶어 보여주는 알프스거리",
    features: [
      "연무장길 모퉁이의 ALFS 플래그십 쇼룸부터 힐링온·테르엔 송도·뉴욕데이앤나이트가 늘어선 3D 거리를 걸어 다니기",
      "매장 문을 누르면 매장 소개·링크와 함께 각 매장의 3D 쇼룸 입장 버튼이 열리기",
      "비어 있는 5개 부지에 파트너 입점 문의(카카오톡 채널 상담) 연결",
      "9개 언어 전환·음성안내와 시간에 따른 낮·밤 자동 전환",
    ],
    youCanBuild: "여러 매장을 하나의 3D 거리로 묶어, 손님이 골목을 걸으며 매장을 고르고 입점 문의까지 이어지게 만들 수 있습니다.",
    liveUrl: "https://street.alfs.kr/",
  },
  {
    id: "bamboo-blooms",
    title: "노원 명품피부관리 3D 쇼룸",
    tag: "3D 쇼룸 · 뷰티 · 시안",
    images: [
      "/shots/bamboo-blooms-01.jpg",
      "/shots/bamboo-blooms-02.jpg",
      "/shots/bamboo-blooms-03.jpg",
    ],
    who: "노원에서 20년 뱀부테라피로 1:1 케어를 하는 명품피부관리 (bamboo.blooms)",
    features: [
      "6.9평 프라이빗 뱀부테라피 룸을 그대로 옮긴 1인 3D 쇼룸 — 화면을 드래그해 둘러보고 바닥을 눌러 걸어 다니기",
      "대나무 스틱 수기(뱀부테라피), 60~70분 1:1 시그니처 프로그램, 김영옥 원장 소개, 오시는 길 4개 지점",
      "전체 보기·자동 투어·시점 초기화 버튼을 갖춘 AAM 3D 쇼룸 시안 데모",
    ],
    youCanBuild: "작은 1인 스파·피부관리실도, 손님이 미리 걸어 보고 마음에 드는 공간을 예약 전에 체험하게 만들 수 있습니다.",
    liveUrl: "https://trsy217-glitch.github.io/bamboo-blooms-3d-demo/",
  },
  {
    id: "winekorea3d",
    title: "와인코리아 3D MR 가상체험관",
    tag: "3D 가상체험관 · 와이너리",
    images: [
      "/shots/winekorea3d-01.jpg",
      "/shots/winekorea3d-02.jpg",
      "/shots/winekorea3d-03.jpg",
    ],
    who: "투어·대관·숙박 예약을 받는 와이너리 샤토마니 (와인코리아)",
    features: [
      "정원에서 시작해 와인동·200m 오크통 토굴·온실·숙박동·포도밭·국악 열차까지 걸어 다니며 둘러보기",
      "포도 요정 '마니'가 동선과 볼거리를 음성으로 안내하고, 대표 와인 8종을 하나씩 눌러 살펴보기",
      "둘러보던 자리에서 투어·대관·숙박 예약 요청서까지 작성",
    ],
    youCanBuild: "공장이나 매장에 오지 않아도, 손님이 먼저 걸어 보고 나서 예약하게 되는 공간을 만들 수 있습니다.",
    liveUrl: "https://winekorea3d.vercel.app/",
  },
  {
    id: "laellab",
    title: "레엘랩 LAEL LAB",
    tag: "스피치 코칭 · 온라인 클래스",
    images: ["/shots/laellab-01.jpg", "/shots/laellab-02.jpg"],
    who: "면접과 발표를 앞둔 사람을 가르치는 프리미엄 스피치 코칭 브랜드",
    features: [
      "강사 소개부터 커리큘럼까지 한 페이지에 담은 브랜드 사이트",
      "대입 면접 패키지·온라인 특강·전자책을 상품별로 나눈 신청 동선",
      "혼자서도 면접을 연습하도록 만든 AI 면접 프로그램",
    ],
    youCanBuild: "당신의 강의와 노하우를, 신청과 결제까지 이어지는 온라인 클래스로 만들 수 있습니다.",
    liveUrl: "https://www.laellab.com",
  },
  {
    id: "shabu74",
    title: "샤브74",
    tag: "로컬 F&B · 브랜드 웹 & 쇼룸",
    images: [
      "/shots/shabu74-01.jpg",
      "/shots/shabu74-02.jpg",
      "/shots/shabu74-showroom-01.jpg",
      "/shots/shabu74-showroom-02.jpg",
    ],
    who: "진주 평거동에서 한우 샤브샤브를 내는 동네 매장",
    features: [
      "매장 이야기·메뉴·가격·예약을 한 페이지에 담은 브랜드 사이트",
      "직접 기르는 채소 이야기를 사진으로 보여주는 소개 화면",
      "스크롤하면 가게 안을 걸어 들어가는 2D·3D 쇼룸 체험",
    ],
    youCanBuild: "동네 매장 하나로도 '가보고 싶은 가게'가 되는 웹과 쇼룸을 만들 수 있습니다.",
    liveUrl: "https://shabu74-a9wn.vercel.app/",
  },
  {
    id: "alfs",
    title: "알프스 AL.F.S",
    tag: "브랜드 커머스 · 팀 업무 앱",
    images: ["/shots/alfs-01.jpg", "/shots/alfs-02.jpg", "/shots/alfs-work-01.jpg"],
    who: "오륜미네랄·효소세상을 유통하는 웰니스 사업자",
    features: [
      "상품 소개부터 구매·배송·환불 안내까지 갖춘 자사몰",
      "AI 마케팅 상담으로 이어지는 브랜드 사이트",
      "직원이 일정·비용·고객을 한 화면에서 보는 업무 앱",
    ],
    youCanBuild: "물건을 파는 일과 팀을 굴리는 일을, 하나의 브랜드 아래에서 함께 할 수 있습니다.",
    liveUrl: "https://alfs.kr",
  },
  {
    id: "enzyme-world",
    title: "효소세상",
    tag: "건강식품 · 제품 카탈로그",
    images: ["/shots/enzyme-01.jpg", "/shots/enzyme-02.jpg"],
    who: "발효 효소를 만들고 총판으로 유통하는 제품 회사",
    features: [
      "제품의 규격·역가·가격을 한눈에 비교하는 카탈로그",
      "원료와 OEM 상담으로 이어지는 기업 문의 동선",
      "대리점·총판 모집과 파트너 로그인을 나눠 둔 구조",
    ],
    youCanBuild: "도매와 소매를 함께 하는 제품 카탈로그를 만들 수 있습니다.",
    liveUrl: "https://enzyme-world.vercel.app/products.html",
  },
  {
    id: "aivo",
    title: "아이보 AIVO",
    tag: "개인 AI 비서 · 업무 앱",
    images: ["/shots/aivo-01.jpg"],
    who: "혼자 사업을 굴리는 1인 사업자",
    features: [
      "오늘 있었던 일을 말하면 AI가 할 일을 정리해 주는 홈",
      "콘텐츠·고객관리·교육을 한 화면에 모은 도구들",
      "휴대폰에 설치해 쓰는 앱 형태의 화면",
    ],
    youCanBuild: "'오늘 뭘 해야 하지'를 없애 주는 나만의 비서를 만들 수 있습니다.",
    liveUrl: "https://aibizplatform-aivo.vercel.app",
  },
  {
    id: "shortform-aam",
    title: "숏폼AAM",
    tag: "AI 영상 · 숏폼 자동화 · 제작 중",
    images: ["/shots/shortform-01.jpg"],
    who: "매일 쇼츠를 올려야 하는 1인 브랜드와 가게",
    features: [
      "한 줄 문장에서 대본·장면·성우·자막까지 이어지는 제작",
      "동물 캐릭터가 상황극을 연기하는 공감 쇼츠",
      "정해진 시간에 매일 자동으로 올리는 연재",
    ],
    youCanBuild: "콘텐츠를 만들 시간이 없어도, 매일 한 편씩 올라가는 채널을 만들 수 있습니다.",
    liveUrl: "https://story-shortform-ai.vercel.app/",
  },
  {
    id: "oryun-mineral",
    title: "오륜미네랄 브랜드 영상",
    tag: "브랜드 필름 · 유튜브",
    images: ["/shots/oryun-mineral-01.jpg"],
    who: "미네랄디톡스 유튜브 채널과 오륜미네랄을 함께 운영하는 팀",
    features: [
      "제품을 마시는 하루를 그린 브랜드 영상",
      "유튜브 채널에 올린 12분 분량의 제품 라인업 영상",
      "제품 소개 페이지와 상세 이미지에 그대로 쓰는 장면들",
    ],
    youCanBuild: "당신의 제품도 영상 한 편으로 '왜 이걸 사야 하는지'를 말하게 만들 수 있습니다.",
    liveUrl: "https://youtu.be/s4NerJjxdKs",
  },
];
