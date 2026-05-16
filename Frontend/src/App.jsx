import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Hero2 from './components/Hero2';
import { About, Contact, Experience, Hero, Navbar, Tech, Works, StarsCanvas, Education} from "./components";
function App() {
  return (
    <>
      <BrowserRouter>
        <div className='relative z-0 bg-primary'>
          <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
            {/* <Navbar /> */}
            <Hero2 />
          </div>
          <About /><br /><br />
          <Experience />
          <Tech />
          <Works />
          
          <div className='relative z-0'>
            <Contact />
            <StarsCanvas />
          </div>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
