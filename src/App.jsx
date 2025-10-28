import React from 'react'
import NavBar from './components/NavBar'
import ButtonBar from './components/ButtonBar'
import Hero from './components/Hero'
import Solution from './components/Solution'
import Job from './components/Job'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <header>
        <NavBar />
      </header>
      <main className='relative'>
        
        <Hero />
        <Solution />
        <Job/>  
        <Footer/>
        <ButtonBar />
      </main>
    </div>
  )
}

export default App
