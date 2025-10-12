import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Intro from './components/Intro'
import About from './components/About'
import Skills from './components/Skills'

function App() {
  return (
    <>
    <div className="home">
       <Navbar />
       <Intro />
    </div>
    <About />
    <Skills />
    </>
  )
}

export default App
