import React from 'react';
import Container from '../../Container';
import { FaR, FaRegCircleUser } from 'react-icons/fa6';
import heroImg from '@assets/hero.webp';

const Header = ({ children }) => {
  const headerStyle = {
    backgroundImage: `linear-gradient(-12.53deg, rgba(11,29,38,0) 31.055%, rgba(11,29,38,1) 108.93%), url(${heroImg})`,
  };
  const navBar = ['Equipment', 'About us', 'Blog'];
  return (
    <header
      style={headerStyle}
      className="pt-6 bg-cover bg-center min-h-screen pb-[850px]"
    >
      <Container
        className="flex items-center justify-between"
        dataAnimate="fadeIn"
      >
        <h2 className="font-[chronicle] text-[32px] font-bold tracking-[0.01em] capitalize text-[rgba(255,255,255,1)] m-0">
          MNTN
        </h2>
        <nav className="flex items-center gap-[40px]">
          {navBar.map((item, index) => (
            <a
              href="#"
              key={index}
              className="font-[gilroy] text-[18px] font-bold text-[rgba(255,255,255,1)] opacity-70 transition-opacity duration-300 ease-in-out hover:opacity-100"
            >
              {item}
            </a>
          ))}
        </nav>
        <a
          href="#"
          className="flex items-center gap-[10px] font-[gilroy] text-[17px] font-bold text-[rgba(255,255,255,1)] opacity-70 transition-opacity duration-300 ease-in-out hover:opacity-100"
        >
          <FaRegCircleUser /> Account
        </a>
      </Container>
      {children}
    </header>
  );
};

export default Header;
