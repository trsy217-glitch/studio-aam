import { KAKAO_CHANNEL_URL } from "@/lib/links";

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <h2>기억될 무언가를, 함께 만들어요</h2>
        <p>
          아직 아무것도 정해지지 않았어도 좋습니다.
          <br />
          편하게 이야기를 나눠보세요. 카카오톡 채널로 바로 상담드립니다.
        </p>
        <div className="actions">
          <a
            className="btn"
            href={KAKAO_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            카카오톡 상담
          </a>
        </div>
      </div>
    </section>
  );
}
