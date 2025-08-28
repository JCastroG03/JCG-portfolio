import './App.css'
import Header from './components/Header'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'

function App() {

  return (
    <>
      <div class="space-y-4">
        <Header />
        <About />
        <Projects />
        <Experience />
      </div>
    </>
  )
}

export default App
