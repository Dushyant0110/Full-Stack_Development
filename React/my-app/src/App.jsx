// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'
import Button  from './button.jsx'

function App() {
  
  return (
    <>
      
      <section id="center">
        <Button handleBtnClick={()=>alert("Hello")} content="CLICK THIS !!" />
      </section>
    </>
  )
}

export default App



