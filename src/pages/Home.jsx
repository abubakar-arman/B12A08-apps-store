import React from 'react';
import Hero from '../components/Hero';
import States from '../components/States';
import TopApps from '../components/TopApps';

const Home = () => {
    return (
        <div>
          <Hero />
          <States />
          <TopApps />
        </div>
    );
};

export default Home;