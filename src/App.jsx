import Header from "./components/Header"
import Hero from "./components/Hero"
import FourPillars from "./components/FourPillars"
import Schedule from "./components/Schedule"
import Programs from "./components/Programs"
import Showcase from "./components/Showcase"
import Testimonials from "./components/Testimonials"
import Footer from "./components/Footer"

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <FourPillars />
      <Schedule />
      <Programs />
      <Showcase />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default App
