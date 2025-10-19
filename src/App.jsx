import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import States from './components/States'

function App() {

  return (
    <div id='body' className='bg-gray-200/40 h-screen'>
      <Navbar />
      <Hero />
      <States />
    </div>
  )
}

export default App
