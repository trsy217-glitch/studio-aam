import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAllTrends, formatTrendDate } from "@/lib/trends";

const TITLE = "트렌드 소식 — 3D 쇼룸·AI 검색·AI 마케팅 | AAM Studio";
const DESCRIPTION =
  "3D 가상쇼룸의 실제 성과, 챗GPT·제미나이에 인용되는 GEO 전략, AI 마케팅과 광고대행 비용 비교까지. AAM Studio가 2026년 공개 자료와 실측 데이터로 정리한 트렌드 칼럼입니다.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "트렌드 소식",
    "3D 가상쇼룸",
    "3D 쇼룸 제작",
    "GEO",
    "AI 검색 최적화",
    "AI 마케팅",
    "광고대행 비용",
    "AAM Studio",
  ],
  alternates: { canonical: "/trends" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/trends",
    siteName: "AAM Studio",
    images: ["/og.png"],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export default function TrendsPage() {
  const posts = getAllTrends();
  const [feature, ...rest] = posts;

  return (
    <main className="trends-page">
      <Navbar />

      <section className="trends-hero">
        <div className="wrap">
          <p className="label">Trend Letter · 2026</p>
          <h1>트렌드 소식</h1>
          <p className="lead">
            숫자로 확인한 변화만 씁니다. 3D 쇼룸이 매출을 바꾸는 방식, AI 검색이 손님을 데려오는
            경로, AI 마케팅과 광고대행의 실제 비용 — 우리 가게에 적용할 수 있는 형태로 정리했습니다.
          </p>
          <div className="hero-meta">
            <span>
              전체 <b>{posts.length}편</b>
            </span>
            <span>3D 쇼룸 · AI 검색 · AI 마케팅</span>
            <span>주제별 2~3주 간격 업데이트</span>
          </div>
        </div>
      </section>

      <section className="trend-list">
        <div className="wrap">
          <a className="trend-feature" href={`/trends/${feature.slug}`}>
            <div>
              <p className="cat">{feature.category} · 이번 호</p>
              <h2>{feature.title}</h2>
              <p className="excerpt">{feature.excerpt}</p>
              <div className="meta">
                <span>{formatTrendDate(feature.date)}</span>
                <span>읽는 시간 {feature.readingMinutes}분</span>
                <span>AAM Studio 편집팀</span>
              </div>
              <div className="go">
                글 읽기 <span aria-hidden="true">→</span>
              </div>
            </div>
            <div className="stat-stack">
              {feature.stats.map((s) => (
                <div className="stat" key={s.label}>
                  <strong>{s.value}</strong>
                  <span>
                    {s.label} · {s.note}
                  </span>
                </div>
              ))}
            </div>
          </a>

          <div className="trend-grid">
            {rest.map((post) => (
              <article className="trend-card" key={post.slug}>
                <p className="cat">{post.category}</p>
                <h3>
                  <a href={`/trends/${post.slug}`}>{post.shortTitle}</a>
                </h3>
                <p>{post.excerpt}</p>
                <div className="foot">
                  <span>
                    {formatTrendDate(post.date)} · {post.readingMinutes}분
                  </span>
                  <a className="more" href={`/trends/${post.slug}`}>
                    읽기 →
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="trends-bottom">
            <p style={{ margin: 0 }}>
              다루었으면 하는 주제가 있으면 알려 주세요. 3D 쇼룸·AI 검색·AI 마케팅 중 더 깊이
              파고들 주제를 정해 다음 호로 준비합니다.
            </p>
            <a className="btn small" href="/#planner">
              7분 AI 기획실
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
