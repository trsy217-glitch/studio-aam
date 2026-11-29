import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SHOWROOMS } from "@/lib/showrooms";
import {
  TRENDS,
  getTrend,
  getRelatedTrends,
  formatTrendDate,
} from "@/lib/trends";

export const dynamicParams = false;

export function generateStaticParams() {
  return TRENDS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getTrend(slug);
  if (!post) return {};

  const url = `/trends/${post.slug}`;
  return {
    title: `${post.shortTitle} | AAM 트렌드 소식`,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      siteName: "AAM Studio",
      locale: "ko_KR",
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.modified,
      authors: ["AAM Studio"],
      images: ["/og.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: ["/og.png"],
    },
  };
}

function Table({ table }) {
  return (
    <div className="table-block">
      <div className="table-wrap">
        <table>
          {table.caption ? <caption>{table.caption}</caption> : null}
          <thead>
            <tr>
              {table.head.map((h, i) => (
                <th key={i} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="table-hint">표는 옆으로 넘겨 전체를 볼 수 있습니다 →</p>
    </div>
  );
}

function ShowroomCards() {
  return (
    <div className="article-showrooms">
      {SHOWROOMS.map((s) => (
        <a
          key={s.url}
          className="showroom-card"
          href={s.url}
          target="_blank"
          rel="noreferrer"
        >
          <span className="showroom-thumb">
            <img src={s.img} alt={`${s.name} 3D 쇼룸 화면`} loading="lazy" />
            <span className="showroom-badge">{s.tag}</span>
          </span>
          <span className="showroom-body">
            <strong>{s.name}</strong>
            <em>{s.en}</em>
            <span className="showroom-desc">{s.desc}</span>
            <span className="showroom-go">쇼룸 열기 ↗</span>
          </span>
        </a>
      ))}
    </div>
  );
}

export default async function TrendDetailPage({ params }) {
  const { slug } = await params;
  const post = getTrend(slug);
  if (!post) notFound();

  const related = getRelatedTrends(post);
  const pageUrl = `https://www.studio-aam.com/trends/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.modified,
    inLanguage: "ko-KR",
    articleSection: post.category,
    keywords: post.keywords.join(", "),
    image: ["https://www.studio-aam.com/og.png"],
    author: {
      "@type": "Organization",
      name: "AAM Studio",
      url: "https://www.studio-aam.com",
    },
    publisher: {
      "@type": "Organization",
      name: "주식회사 얼어바웃마케팅",
      url: "https://www.studio-aam.com",
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "AAM Studio",
        item: "https://www.studio-aam.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "트렌드 소식",
        item: "https://www.studio-aam.com/trends",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.shortTitle,
        item: pageUrl,
      },
    ],
  };

  return (
    <main className="article-page">
      <Navbar />

      <article>
        <header className="article-head">
          <div className="wrap">
            <nav className="article-crumbs" aria-label="위치">
              <a href="/">AAM Studio</a>
              <span className="sep">/</span>
              <a href="/trends">트렌드 소식</a>
              <span className="sep">/</span>
              <span>{post.category}</span>
            </nav>

            <p className="label">Trend Letter · {post.category}</p>
            <h1>{post.title}</h1>
            <p className="lead">{post.subtitle}</p>

            <div className="meta">
              <span>
                <b>{formatTrendDate(post.date)}</b>
              </span>
              <span>읽는 시간 {post.readingMinutes}분</span>
              <span>AAM Studio 편집팀</span>
            </div>

            <div className="article-stats">
              {post.stats.map((s) => (
                <div className="article-stat" key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                  <em>{s.note}</em>
                </div>
              ))}
            </div>
          </div>
        </header>

        <div className="wrap">
          <div className="article-layout">
            <aside className="article-toc" aria-label="목차">
              <p className="toc-title">이 글의 목차</p>
              <ol>
                {post.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.heading}</a>
                  </li>
                ))}
              </ol>
              <div className="toc-cta">
                <a href="/#planner">우리 브랜드에 적용하기 →</a>
              </div>
            </aside>

            <div className="article-body">
              <div className="article-summary">
                <p className="t">3줄 요약</p>
                <ul>
                  {post.summary.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>

              {post.sections.map((section) => (
                <section key={section.id} aria-labelledby={section.id}>
                  <h2 id={section.id}>
                    {section.kicker ? (
                      <span className="kicker">{section.kicker}</span>
                    ) : null}
                    {section.heading}
                  </h2>

                  {(section.paragraphs || []).map((p, i) => (
                    <p key={`p-${i}`}>{p}</p>
                  ))}

                  {section.bullets ? (
                    <ul className="bullets">
                      {section.bullets.map((b, i) => (
                        <li key={`b-${i}`}>{b}</li>
                      ))}
                    </ul>
                  ) : null}

                  {section.table ? <Table table={section.table} /> : null}

                  {section.showrooms ? <ShowroomCards /> : null}

                  {(section.paragraphsAfter || []).map((p, i) => (
                    <p key={`pa-${i}`}>{p}</p>
                  ))}

                  {section.quote ? (
                    <blockquote className="article-quote">
                      “{section.quote.text}”
                      {section.quote.cite ? (
                        <cite>{section.quote.cite}</cite>
                      ) : null}
                    </blockquote>
                  ) : null}

                  {section.callout ? (
                    <div className="article-callout">
                      <strong>{section.callout.title}</strong>
                      <p>{section.callout.body}</p>
                    </div>
                  ) : null}
                </section>
              ))}

              <section className="article-sources" aria-labelledby="sources">
                <h3 id="sources">출처</h3>
                <ol>
                  {post.sources.map((s, i) => (
                    <li key={i}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.label}
                      </a>
                      <span className="pub">
                        {[s.publisher, s.date].filter(Boolean).join(" · ")}
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="article-disclaimer">
                  이 글의 수치는 각 출처가 공개한 값이며, 조사 대상과 조건이 서로 다릅니다. 우리
                  사업에 그대로 적용되는 값이 아니므로, 자사 데이터와 비교해 판단하시길 권합니다.
                  이 글은 2026년 11월 기준으로 작성되었습니다.
                </p>
              </section>

              <div className="article-cta">
                <h3>우리 브랜드에는 어떻게 적용할까요</h3>
                <p>
                  매장 사진 몇 장, 사이트 주소, 최근 3개월 숫자만 있으면 충분합니다. 3D 쇼룸·AI
                  검색·마케팅 예산 중 어디부터 손대면 좋을지 함께 정리해 드립니다.
                </p>
                <div className="actions">
                  <a className="btn" href="/#planner">
                    7분 AI 기획실 시작
                  </a>
                  <a
                    className="btn ghost dark"
                    href="http://pf.kakao.com/_axaUrX/chat"
                    target="_blank"
                    rel="noreferrer"
                  >
                    카카오톡 상담
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="article-next">
        <div className="wrap">
          <div className="head">
            <h2>다음에 읽을 글</h2>
            <a href="/trends">전체 보기 →</a>
          </div>
          <div className="row">
            {related.map((r) => (
              <a className="card" href={`/trends/${r.slug}`} key={r.slug}>
                <span>{r.category}</span>
                <strong>{r.shortTitle}</strong>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </main>
  );
}
