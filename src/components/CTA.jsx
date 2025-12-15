import '../assets/scss/pages/CTA.scss'

function CTA() {
  return (
    <section className="cta">
      <div className="cta__container">
        <div className="cta__content">
          <h2 className="cta__title">지금 바로 시작하세요</h2>
          <p className="cta__description">
            첫 7일은 무료로 체험해보세요.
            <br />
            AI 튜터와 함께하는 새로운 코딩 학습의 경험을 만나보실 수 있습니다.
          </p>
          <button className="cta__button">무료 체험 시작하기</button>
          <p className="cta__note">신용카드 없이 시작 가능</p>
        </div>
      </div>
    </section>
  )
}

export default CTA

