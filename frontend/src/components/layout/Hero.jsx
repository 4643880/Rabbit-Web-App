import React from 'react';
import heroImg from '../../assets/heroimage.avif';
import { Link } from 'react-router';
import { TEXTS } from '../../constants/texts';

const Hero = () => {
  return (
    <section className='relative'>
      <img
        // src={
        //   'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1494&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        // }
        src={heroImg}
        alt='Hero image'
        className='w-full h-[400px] object-cover md:h-[600px] lg:h-[750px]'
      />
      <div className='absolute bg-black/50 inset-0 flex items-center justify-center'>
        <div className='text-center text-white p-6 '>
          <h1 className='text-4xl md:text-9xl font-bold tracking-tighter uppercase mb-4'>
            {TEXTS.HERO.TITLE_LINE_1} <br /> {TEXTS.HERO.TITLE_LINE_2}
          </h1>
          <p className='text-sm tracking-tighter md:text-lg mb-6'>
            {TEXTS.HERO.SUBTITLE}
          </p>
          <Link
            to='#'
            className='hover:bg-black/25 hover:text-white transition-all duration-300 border-white border-2 hover:border-white hover:border-2 bg-white text-gray-950 px-6 py-2 rounded-full text-lg'
          >
            {TEXTS.HERO.BUTTON}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
