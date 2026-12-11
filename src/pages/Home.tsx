import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import FeaturedServices from '@/components/FeaturedServices';
import Destinations from '@/components/Destinations';
import WhyChooseUs from '@/components/WhyChooseUs';
import FinalCTA from '@/components/FinalCTA';
import ExperiencesGallery from '../components/ExperiencesGallery';
import SignatureExperiences from '@/components/SignatureExperiences';
import MoroccoAutoGallery from '@/components/MoroccoAutoGallery';
import CitiesGallery from '@/components/CitiesGallery';
import AgafayPackage from '@/components/AgafayPackage';

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <SignatureExperiences />
      <FeaturedServices />
      <AgafayPackage />
      <Destinations />
      <CitiesGallery />
      <MoroccoAutoGallery />
      <ExperiencesGallery />
      <WhyChooseUs />
      <FinalCTA />
    </>
  );
}
