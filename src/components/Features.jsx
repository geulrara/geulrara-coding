import '../assets/scss/pages/Features.scss'

function Features() {
  const features = [
    {
      icon: '🤖',
      title: 'AI 개인 맞춤 튜터',
      description: '학습자의 수준과 속도에 맞춘 개인화된 학습 경로를 제공합니다.'
    },
    {
      icon: '💡',
      title: '실시간 코드 리뷰',
      description: '작성한 코드를 즉시 분석하고 개선 사항을 제안받으세요.'
    },
    {
      icon: '🚀',
      title: '실전 프로젝트 중심',
      description: '이론보다 실전! 바로 써먹을 수 있는 프로젝트로 배웁니다.'
    },
    {
      icon: '📊',
      title: '학습 진도 추적',
      description: '내 학습 현황을 한눈에 확인하고 목표 달성까지 관리하세요.'
    },
    {
      icon: '🎯',
      title: '문제 해결 중심 학습',
      description: '실제 개발 환경과 유사한 문제를 해결하며 성장합니다.'
    },
    {
      icon: '🌟',
      title: '자동화된 피드백',
      description: 'AI가 24/7 학습을 지원하고 즉각적인 피드백을 제공합니다.'
    }
  ]

  return (
    <section className="features">
      <div className="features__container">
        <div className="features__header">
          <h2 className="features__title">왜 우리와 함께 배워야 할까요?</h2>
          <p className="features__subtitle">
            AI 기반 학습 플랫폼의 차별화된 경험을 만나보세요
          </p>
        </div>
        <div className="features__grid">
          {features.map((feature, index) => (
            <div key={index} className="features__card">
              <div className="features__icon">{feature.icon}</div>
              <h3 className="features__card-title">{feature.title}</h3>
              <p className="features__card-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features

