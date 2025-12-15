import '../assets/scss/pages/Courses.scss'

function Courses() {
  const courses = [
    {
      title: '기초 코딩 마스터',
      level: '입문',
      duration: '8주',
      description: '프로그래밍의 기초부터 탄탄하게. Python과 JavaScript로 시작하는 코딩 여정.',
      topics: ['변수와 함수', '조건문과 반복문', '데이터 구조', '프로젝트 실습']
    },
    {
      title: '웹 개발 종합',
      level: '중급',
      duration: '12주',
      description: '프론트엔드와 백엔드를 아우르는 풀스택 웹 개발자를 위한 완벽한 커리큘럼.',
      topics: ['React/Vue.js', 'Node.js', '데이터베이스', '배포와 운영']
    },
    {
      title: 'AI/ML 실전 프로젝트',
      level: '고급',
      duration: '16주',
      description: '머신러닝과 딥러닝을 활용한 실제 서비스를 만들어보는 고급 과정.',
      topics: ['TensorFlow/PyTorch', '데이터 분석', '모델 학습', '프로덕션 배포']
    }
  ]

  return (
    <section className="courses">
      <div className="courses__container">
        <div className="courses__header">
          <h2 className="courses__title">인기 코딩 과정</h2>
          <p className="courses__subtitle">
            AI 튜터와 함께하는 단계별 학습 프로그램
          </p>
        </div>
        <div className="courses__grid">
          {courses.map((course, index) => (
            <div key={index} className="courses__card">
              <div className="courses__badge courses__badge--level">
                {course.level}
              </div>
              <div className="courses__badge courses__badge--duration">
                {course.duration}
              </div>
              <h3 className="courses__card-title">{course.title}</h3>
              <p className="courses__card-description">{course.description}</p>
              <ul className="courses__topics">
                {course.topics.map((topic, topicIndex) => (
                  <li key={topicIndex} className="courses__topic">
                    ✓ {topic}
                  </li>
                ))}
              </ul>
              <button className="courses__button">자세히 보기</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Courses

