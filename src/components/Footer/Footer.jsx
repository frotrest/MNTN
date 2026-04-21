import React from 'react';
import Container from '../../Container';
import { FaInstagram, FaTwitter } from 'react-icons/fa6';
import { FaLongArrowAltDown } from 'react-icons/fa';

const Footer = () => {
  const blogs = [
    {
      blogTitle: 'More on The Blog',
      blogItems: [
        'About MHTN',
        'Contributors & Writers',
        'Write For Us',
        'Contact Us',
        'Privacy Policy',
      ],
    },
    {
      blogTitle: 'More on MNTN',
      blogItems: ['The Team', 'Jobs', 'Press'],
    },
  ];
  return (
    <footer
      id="footer"
      style={{
        background: 'rgba(11, 29, 38, 1)',
      }}
      className="pt-50 pb-[120px] flex items-center"
    >
      <Container
        className="flex items-center justify-between"
        dataAnimate="fadeInUp"
      >
        <div className="flex flex-col items-start gap-[120px]">
          <div className="flex flex-col items-start gap-[25px]">
            <h5 className="font-[chronicle] text-[32px] font-bold tracking-[0.01em] capitalize text-[rgba(255,255,255,1)] m-0">
              MNTN
            </h5>
            <p className="text-[#ffffff] text-[18px] font-[gilroy] w-[300px] font-bold">
              Get out there & discover your next slope, mountain & destination!
            </p>
          </div>
          <span className="text-[#ffffff] text-[18px] opacity-40 font-[gilroy]">
            Copyright 2019 MNTN, Inc. Terms & Privacy
          </span>
        </div>
        {blogs.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-start gap-[25px] h-[280px]"
          >
            <h2 className="text-[#fbd784] text-[24px] font-[gilroy] font-bold">
              {item.blogTitle}
            </h2>
            <ul className="flex flex-col items-start gap-[15px]">
              {item.blogItems.map((link, linkIndex) => (
                <li key={linkIndex}>
                  <a
                    href="#"
                    className="text-white text-[18px] font-[gilroy] hover:text-[#FBD784] transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </footer>
  );
};

export default Footer;
