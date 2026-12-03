import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import FeaturedServices from '@/components/FeaturedServices';
import Destinations from '@/components/Destinations';
import AccommodationGallery from '@/components/AccommodationGallery';
import WhyChooseUs from '@/components/WhyChooseUs';
import FinalCTA from '@/components/FinalCTA';
import ExperiencesGallery from '../components/ExperiencesGallery';

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <FeaturedServices />
      <Destinations />
      <AccommodationGallery />
        <ExperiencesGallery />
      <WhyChooseUs />
      <FinalCTA />
    </>
  );
}
