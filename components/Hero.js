import { KAKAO_CHANNEL_URL } from "@/lib/links";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* 시네마틱 배경: 자영업자 → 브랜드 전환 분위기 */}
      <div className="hero-bg-cinematic">
        <video
          src="/video/aam-promo.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
      </div>
      <div className="veil" />

      <div className="hero-center">
        <h1 className="hero-headline">
          <span className="hero-main">
            웹·앱 · 3D 쇼룸 · 영상제작
            <br />
            AI 직원
          </span>
        </h1>

        <div className="hero-actions">
          <a className="btn" href="#portfolio">포트폴리오</a>
          <a className="btn ghost dark" href={KAKAO_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
            제작 문의상담
          </a>
        </div>
      </div>

      <div className="hero-bottom">
        <span>AAM STUDIO / SEOUL</span>
        <a className="scroll-hint" href="#portfolio">
          포트폴리오 탭에서 실제 작업물을 확인해 보세요 →
        </a>
      </div>
    </section>
  );
}
