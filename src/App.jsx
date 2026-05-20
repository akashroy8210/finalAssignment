import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './component/Navbar'

function App() {
  const [nav, setNav] = useState("Home")
  return (
    <div className='home-page'>
      <Navbar setNav={setNav} nav={nav} />
      <div className='home-body'>
        <h1>{nav}</h1>
      </div>
    </div>
  )
}

export default App
