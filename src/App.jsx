import React from 'react'
import NavBar from './components/NavBar'
import ButtonBar from './components/ButtonBar'

function App() {
  return (
    <div>
      <header>
        <NavBar/>
      </header>
      <main className='relative'>
        <ButtonBar/>
      </main>
    </div>
  )
}

export default App
