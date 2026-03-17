import Hero from '../components/Hero';
import Slider from '../components/Slider';
import HomeShowcase from '../components/HomeShowcase';

const HomePage = ({ onGetStarted }) => {
  return (
    <>
      <Hero onGetStarted={onGetStarted} />
      <Slider />
      <HomeShowcase />
    </>
  );
};

export default HomePage;
