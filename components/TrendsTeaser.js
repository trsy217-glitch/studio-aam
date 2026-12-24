import { getAllTrends, formatTrendDate } from "@/lib/trends";

export default function TrendsTeaser() {
  const posts = getAllTrends().slice(0, 3);

  return (
    <section className="section trends-teaser" id="trends-preview">
      <div className="wrap wide">
        <div className="section-head">
          <p className="label">Trend Letter</p>
          <h2>요즘 숫자로 확인한 것들</h2>
          <p>
            3D 쇼룸·AI 검색·AI 마케팅. 공개된 자료와 실측 데이터만 골라, 우리 가게에 적용할 수 있는
            형태로 정리했습니다.
          </p>
        </div>

        <div className="teaser-grid">
          {posts.map((post) => (
            <a className="teaser-card" href={`/trends/${post.slug}`} key={post.slug}>
              <span className="cat">{post.category}</span>
              <h3>{post.shortTitle}</h3>
              <p>{post.excerpt}</p>
              <span className="foot">
                <span>{formatTrendDate(post.date)}</span>
                <span className="more">읽기 →</span>
              </span>
            </a>
          ))}
        </div>

        <a className="teaser-all" href="/trends">
          트렌드 소식 전체 보기 →
        </a>
      </div>
    </section>
  );
}
