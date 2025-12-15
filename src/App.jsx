import './assets/scss/App.scss'
import Hero from './components/Hero'
import Features from './components/Features'
import Courses from './components/Courses'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Hero />
      <Features />
      <Courses />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
