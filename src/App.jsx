import React from 'react'
import NavBar from './components/NavBar'
import ButtonBar from './components/ButtonBar'
import Hero from './components/Hero'
import Solution from './components/Solution'

function App() {
  return (
    <div>
      <header>
        <NavBar />
      </header>
      <main className='relative'>
        <ButtonBar />
        <Hero />
        <Solution />
 
      </main>
    </div>
  )
}

export default App
