import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import HeroSection from '../components/home/HeroSection';
import FeaturedCourses from '../components/home/FeaturedCourses';
import Testimonials from '../components/home/Testimonials';
import ContactForm from '../components/home/ContactForm';
import StatsSection from '../components/home/StatsSection';

const HomePage = () => {
  const { user } = useSelector(state => state.auth);

  return (
    <div>
      <HeroSection />
      <StatsSection />
      <FeaturedCourses />
      <Testimonials />
      <ContactForm />
    </div>
  );
};

export default HomePage;
