import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://www.studio-aam.com"),
  title: "AAM Studio — 3D 가상쇼룸·웹사이트·홍보영상 제작",
  description:
    "3D 가상쇼룸 제작, 웹사이트 제작, 홍보영상, 콘텐츠 스토리 마케팅을 하나의 브랜드 경험으로 연결하는 AAM Studio입니다. 홈페이지도 만들었고 SNS도 하는데 왜 기억되지 않을까요. AAM은 무엇을 만들까보다 무엇을 이야기할까에서 시작합니다. 주식회사 얼어바웃마케팅.",
  keywords: [
    "3D 가상쇼룸 제작",
    "가상쇼룸",
    "웹사이트 제작",
    "홈페이지 제작",
    "홍보영상",
    "홍보영상 제작",
    "콘텐츠 스토리 마케팅",
    "스토리 마케팅",
    "브랜드 스토리텔링",
    "AI 업무 자동화",
    "AAM Studio",
    "주식회사 얼어바웃마케팅",
    "studio-aam",
  ],
  alternates: {
    canonical: "https://www.studio-aam.com",
  },
  verification: {
    google: "XTUWq5K14kUFkYTMcawYssdb9vFO8OXsG1k-ybWEKaw",
    other: {
      "naver-site-verification": "2d874837f628860dfce48f2e8b4ad1265986fdbc",
    },
  },
  openGraph: {
    title: "AAM Studio — 3D 가상쇼룸·웹사이트·홍보영상 제작",
    description:
      "3D 가상쇼룸 제작·웹사이트 제작·홍보영상·콘텐츠 스토리 마케팅을 하나로 연결하는 브랜드 스튜디오",
    url: "https://www.studio-aam.com",
    siteName: "AAM Studio",
    images: ["/og.png"],
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600;700&family=Gowun+Batang:wght@400;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
