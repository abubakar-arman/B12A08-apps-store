import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import States from './components/States'
import TopApps from './components/TopApps'
import Footer from './components/Footer'

function App() {

  return (
    <div id='body' className='bg-gray-200/40'>
      <Navbar />
      <Hero />
      <States />
      <TopApps />
      <Footer />
    </div>
  )
}

export default App
