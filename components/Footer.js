export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <strong>AAM Studio</strong>
          <p className="footer-copy">© {new Date().getFullYear()} 얼어바웃마케팅</p>
        </div>
        <div className="biz">
          <span className="biz-line">상호 주식회사 얼어바웃마케팅 · 대표 고윤주</span>{" "}
          <span className="biz-line">사업자등록번호 860-86-03742 · 통신판매업신고 제 2026-경기김포-3844 호</span>{" "}
          <span className="biz-line">주소 경기도 김포시 김포한강10로133번길 107, 디원시티 시그니처 지식산업센터 9층 952호 (구래동)</span>{" "}
          <span className="biz-line">문의 hello@studio-aam.com</span>{" "}
          <span className="biz-line biz-links">
            <a href="/#ai-lab">AI 마케팅 체험</a> · <a href="/trends">트렌드 소식</a> · <a href="/privacy">개인정보처리방침</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
