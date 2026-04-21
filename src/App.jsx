import React from 'react';
import { useAnimateOnScroll } from './AnimateWatcher';
import Header from './components/Header/Header';
import Hero from './components/Header/Hero';
import Step from './components/Main/Step';
import Footer from './components/Footer/Footer';

function App() {
  useAnimateOnScroll();
  return (
    <>
      <Header>
        <Hero />
      </Header>
      <main
        style={{
          boxShadow: '0px 0px 100px 0px rgba(0, 0, 0, 0.2)',
          background: '#0B1D26',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <div
          style={{
            background:
              'linear-gradient(to bottom, rgba(11, 29, 38, 0) 0%, rgba(11, 29, 38, 1) 100%)',
          }}
          className="w-full h-[300px] absolute -top-[300px] left-0 pointer-events-none"
        ></div>
        <Step />
      </main>
      <Footer />
    </>
  );
}

export default App;
