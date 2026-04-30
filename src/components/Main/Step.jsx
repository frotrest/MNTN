import React from 'react';
import Container from '../../Container';
import StepOne from '@assets/step-one.webp';
import StepTwo from '@assets/step-two.webp';
import StepThree from '@assets/step-three.webp';
import { FaLongArrowAltRight } from 'react-icons/fa';

const Step = () => {
  const steps = [
    {
      stepNumber: '01',
      category: 'Get started',
      title: 'What level of hiker are you?',
      description:
        'Determining what level of hiker you are can be an important tool when planning future hikes. This hiking level guide will help you plan hikes according to different hike ratings set by various websites like All Trails and Modern Hiker. What type of hiker are you – novice, moderate, advanced moderate, expert, or expert backpacker?',
      img: StepOne,
    },
    {
      stepNumber: '02',
      category: 'Hiking Essentials',
      title: 'Picking the right Hiking Gear!',
      description:
        'The nice thing about beginning hiking is that you don’t really need any special gear, you can probably get away with things you already have. Let’s start with clothing. A typical mistake hiking beginners make is wearing jeans and regular clothes, which will get heavy and chafe wif they get sweaty or wet.',
      img: StepTwo,
    },
    {
      stepNumber: '03',
      category: 'where you go is the key',
      title: 'Understand Your Map & Timing',
      description:
        'To start, print out the hiking guide and map. If it’s raining, throw them in a Zip-Lock bag. Read over the guide, study the map, and have a good idea of what to expect. I like to know what my next landmark is as I hike. For example, I’ll read the guide and know that say, in a mile, I make a right turn at the junction..',
      img: StepThree,
    },
  ];
  return (
    <>
      {steps.map((item, index) => {
        const isEven = index % 2 === 0;
        return (
          <section
            key={item.stepNumber}
            className="py-[100px] overflow-hidden"
            id={`step-${index}`}
          >
            <Container
              className={`flex items-center justify-between gap-[50px] relative ${
                isEven ? 'flex-row' : 'flex-row-reverse'
              }`}
              dataAnimate="fadeIn"
            >
              <div className="flex flex-col items-start gap-[30px] max-w-[600px] z-10 relative">
                <h2
                  className={`absolute -top-[100px] -z-10 text-white opacity-10 font-[gilroy] font-bold text-[240px] leading-none select-none ${
                    isEven ? '-left-[80px]' : 'right-0'
                  }`}
                >
                  {item.stepNumber}
                </h2>
                <h5 className="flex items-center gap-[15px] text-[#fbd784] text-[18px] font-[gilroy] uppercase tracking-[6px] font-bold before:content-[''] before:block before:w-[72px] before:h-[2px] before:bg-[#fbd784]">
                  {item.category}
                </h5>
                <h3 className="text-white text-[64px] font-[chronicle] leading-[1.2]">
                  {item.title}
                </h3>
                <p className="text-white text-[18px] font-[gilroy] leading-[32px] font-bold">
                  {item.description}
                </p>
                <a
                  href="#"
                  className="flex items-center gap-[15px] text-[#fbd784] text-[18px] font-[gilroy] tracking-[6px] font-bold opacity-70 transition-opacity duration-300 hover:opacity-100"
                >
                  read more <FaLongArrowAltRight />
                </a>
              </div>
              <div className="max-w-[560px] w-full">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-auto shadow-2xl"
                  loading="lazy"
                />
              </div>
            </Container>
          </section>
        );
      })}
    </>
  );
};

export default Step;
