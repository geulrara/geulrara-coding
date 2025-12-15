import '../assets/scss/layout/Footer.scss'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__content">
          <div className="footer__section">
            <h3 className="footer__title">AI 코딩 교육</h3>
            <p className="footer__description">
              혁신적인 AI 기술로 코딩 학습의 새로운 패러다임을 제시합니다.
            </p>
          </div>
          <div className="footer__section">
            <h4 className="footer__heading">과정</h4>
            <ul className="footer__links">
              <li><a href="#courses">전체 과정</a></li>
              <li><a href="#courses">입문 과정</a></li>
              <li><a href="#courses">중급 과정</a></li>
              <li><a href="#courses">고급 과정</a></li>
            </ul>
          </div>
          <div className="footer__section">
            <h4 className="footer__heading">회사</h4>
            <ul className="footer__links">
              <li><a href="#about">소개</a></li>
              <li><a href="#blog">블로그</a></li>
              <li><a href="#careers">채용</a></li>
              <li><a href="#contact">문의</a></li>
            </ul>
          </div>
          <div className="footer__section">
            <h4 className="footer__heading">지원</h4>
            <ul className="footer__links">
              <li><a href="#help">도움말</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#terms">이용약관</a></li>
              <li><a href="#privacy">개인정보처리방침</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2024 AI 코딩 교육. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

