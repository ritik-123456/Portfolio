import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import './App.css';
import Hero2 from './components/Hero2';
import ScrollGuideAvatar from './components/ScrollGuideAvatar';
import {
  About,
  Contact,
  Experience,
  Tech,
  Works,
  StarsCanvas,
  Education,
} from './components';

function App() {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
        <ScrollGuideAvatar />
        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Hero2 />
        </div>
        <About />
        <Experience />
        <Tech />
        <Works />
        <Education />
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
