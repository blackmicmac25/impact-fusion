import React from 'react';
import Hero from '../components/coaching/Hero';
import Logos from '../components/coaching/Logos';
import Problem from '../components/coaching/Problem';
import Solution from '../components/coaching/Solution';
import Programme from '../components/coaching/Programme';
import Offers from '../components/coaching/Offers';
import Testimonials from '../components/coaching/Testimonials';
import Trainer from '../components/coaching/Trainer';
import FAQ from '../components/coaching/FAQ';
import Contact from '../components/coaching/Contact';

const CoachingPage: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen bg-black">
      <Hero />
      <Logos />
      <Problem />
      <Solution />
      <Programme />
      <Offers />
      <Testimonials />
      <Trainer />
      <FAQ />
      <Contact />
    </div>
  );
};

export default CoachingPage;
