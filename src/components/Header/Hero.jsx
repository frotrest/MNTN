import React from 'react';
import Container from '../../Container';
import { FaInstagram, FaTwitter } from 'react-icons/fa6';
import { FaLongArrowAltDown } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="pt-50 flex items-center">
      <div
        className="flex flex-col items-center gap-6.25 pl-20"
        data-animate="fadeInLeft"
      >
        <h2 className="[writing-mode:vertical-lr] rotate-0 font-[gilroy] text-[17px] font-bold text-[rgba(255,255,255,1)]">
          Follow us
        </h2>
        <FaInstagram size={25} color="white" />
        <FaTwitter size={25} color="white" />
      </div>
      <Container
        className="flex items-center justify-between"
        dataAnimate="fadeIn"
      >
        <div className="flex flex-col items-start gap-7.5">
          <h5 className='flex items-center gap-7.5 text-[#fbd784] text-[18px] font-[gilroy] uppercase tracking-[6px] font-bold before:content-[""] before:bg-[#fbd784] before:w-[70px] before:h-[2px]'>
            A Hiking guide
          </h5>
          <h1 className="text-[#ffffff] text-[71px] font-[chronicle] w-[950px] uppercase font-bold">
            Be prepared for the Mountains and beyond!
          </h1>
          <a
            href="#step-1"
            className="flex items-center gap-[15px] text-white text-[18px] font-[gilroy] uppercase hover:text-[#FBD784] transition-colors duration-300"
          >
            Scroll down <FaLongArrowAltDown />{' '}
          </a>
        </div>
      </Container>
      <div className="flex items-start pr-20" data-animate="fadeInRight">
        <div className="flex flex-col text-right">
          <div className="py-4 pr-6 border-r-4 border-white/50">
            <span className="block text-white font-bold text-lg">Start</span>
          </div>
          <a
            href="#step-0"
            className="py-4 pr-6 border-r-4 border-white/20 hover:border-white/50 transition-colors cursor-pointer"
          >
            <h2 href="" className="block text-white/50 font-bold text-lg">
              01
            </h2>
          </a>
          <a
            href="#step-1"
            className="py-4 pr-6 border-r-4 border-white/20 hover:border-white/50 transition-colors cursor-pointer"
          >
            <h2 className="block text-white/50 font-bold text-lg">02</h2>
          </a>
          <a
            href="#step-2"
            className="py-4 pr-6 border-r-4 border-white/20 hover:border-white/50 transition-colors cursor-pointer"
          >
            <h2 className="block text-white/50 font-bold text-lg">03</h2>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
