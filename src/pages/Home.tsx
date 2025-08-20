import React from 'react';
import HeroSection from '../Components/HeroSection/HeroSection';
import BestSellers from '../Components/BestSellers/BestSellers';
import Footer from "../Components/Footer/Footer";


const Home = () => {
  return (
    <div className="home-page">
      <HeroSection />
      <BestSellers />
     <Footer/> 
    </div>
  );
};

export default Home;
