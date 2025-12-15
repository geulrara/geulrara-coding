import '../assets/scss/pages/Hero.scss'

function Hero() {
  return (
    <section className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__title">
            AI와 함께하는
            <br />
            <span className="hero__title--highlight">혁신적인 코딩 교육</span>
          </h1>
          <p className="hero__description">
            인공지능의 힘으로 코딩을 더 쉽고, 더 재미있게 배워보세요.
            <br />
            실전 프로젝트와 AI 어시스턴트가 함께하는 최고의 학습 경험을 제공합니다.
          </p>
          <div className="hero__buttons">
            <button className="hero__button hero__button--primary">
              무료 체험 시작하기
            </button>
            <button className="hero__button hero__button--secondary">
              과정 둘러보기
            </button>
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__code-block">
            <div className="hero__code-header">
              <div className="hero__code-dot"></div>
              <div className="hero__code-dot"></div>
              <div className="hero__code-dot"></div>
            </div>
            <pre className="hero__code">
              <code>
{`function learnCoding() {
  const ai = new AIAssistant();
  const skills = ai.learn();
  return mastery;
}`}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

