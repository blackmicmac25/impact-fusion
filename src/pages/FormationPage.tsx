import React from 'react';
import Hero from '../components/formation/Hero';
import Logos from '../components/formation/Logos';
import Problem from '../components/formation/Problem';
import Solution from '../components/formation/Solution';
import Programme from '../components/formation/Programme';
import Testimonials from '../components/formation/Testimonials';
import Trainer from '../components/formation/Trainer';
import FAQ from '../components/formation/FAQ';
import Contact from '../components/formation/Contact';

const FormationPage: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen bg-black">
      <Hero />
      <Logos />
      <Problem />
      <Solution />
      <Programme />
      <Testimonials />
      <Trainer />
      <FAQ />
      <Contact />
    </div>
  );
};

export default FormationPage;
