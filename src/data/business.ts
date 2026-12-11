export const business = {
  brand: 'EMAD EXCLUSIVE TOURS',
  slogan: 'Discover Morocco, Experience the Difference.',
  tagline: 'Marrakech · Morocco',
  location: 'Marrakech, Morocco',
  // Configurable contact details — replace with verified values.
  whatsapp: '+212666416118',
  email: 'Abdelilahhamham956@gmail.com',
  languages: ['en', 'fr', 'ar', 'es'] as const,
  defaultLanguage: 'en' as const,
};

export type Language = (typeof business.languages)[number];

export const destinations = [
  {
    id: 'marrakech',
    name: { en: 'Marrakech', fr: 'Marrakech', ar: 'مراكش', es: 'Marrakech' },
    descriptionKey: 'destinations.marrakech.description',
    activityKeys: ['destinations.activity.medinaTour', 'destinations.activity.quadBiking', 'destinations.activity.hotAirBalloon', 'destinations.activity.camelRide', 'destinations.activity.cookingClass', 'destinations.activity.traditionalHammam'],
    image: '/destinations/marrakech.jpg',
  },
  {
    id: 'atlas',
    name: { en: 'Atlas Mountains', fr: "Montagnes de l'Atlas", ar: 'جبال الأطلس', es: 'Montañas del Atlas' },
    descriptionKey: 'destinations.atlas.description',
    activityKeys: ['destinations.activity.mountainHiking', 'destinations.activity.berberVillageVisits', 'destinations.activity.guidedTrekking', 'destinations.activity.traditionalLunch', 'destinations.activity.waterfallExcursions', 'destinations.activity.photographyTours'],
    image: '/destinations/atlas.jpg',
  },
  {
    id: 'agafay',
    name: { en: 'Agafay Desert', fr: "Désert d'Agafay", ar: 'صحراء أكفاي', es: 'Desierto de Agafay' },
    descriptionKey: 'destinations.agafay.description',
    activityKeys: ['destinations.activity.camelRiding', 'destinations.activity.quadBiking', 'destinations.activity.buggyAdventures', 'destinations.activity.desertDinner', 'destinations.activity.poolDayPass', 'destinations.activity.sunsetExperience'],
    image: '/destinations/agafay.jpg',
  },
  {
    id: 'essaouira',
    name: { en: 'Essaouira', fr: 'Essaouira', ar: 'الصويرة', es: 'Essaouira' },
    descriptionKey: 'destinations.essaouira.description',
    activityKeys: ['destinations.activity.medinaWalkingTour', 'destinations.activity.horseRiding', 'destinations.activity.surfing', 'destinations.activity.kitesurfing', 'destinations.activity.seafoodTasting', 'destinations.activity.beachActivities'],
    image: '/destinations/essaouira.jpg',
  },
  {
    id: 'ouarzazate',
    name: { en: 'Ouarzazate', fr: 'Ouarzazate', ar: 'ورزازات', es: 'Ouarzazate' },
    descriptionKey: 'destinations.ouarzazate.description',
    activityKeys: ['destinations.activity.kasbahTours', 'destinations.activity.filmStudioVisits', 'destinations.activity.desertExcursions', 'destinations.activity.fourByFourAdventures', 'destinations.activity.culturalTours', 'destinations.activity.photographyTours'],
    image: '/destinations/ouarzazate.jpg',
  },
  {
    id: 'ourika',
    name: { en: 'Ourika Valley', fr: "Vallée de l'Ourika", ar: 'وادي أوريكا', es: 'Valle de Ourika' },
    descriptionKey: 'destinations.ourika.description',
    activityKeys: ['destinations.activity.waterfallHiking', 'destinations.activity.berberVillageVisits', 'destinations.activity.riversideLunch', 'destinations.activity.mountainTrekking', 'destinations.activity.traditionalMarkets', 'destinations.activity.naturePhotography'],
    image: '/destinations/ourika.jpg',
  },
  {
    id: 'merzouga',
    name: { en: 'Merzouga', fr: 'Merzouga', ar: 'مرزوكة', es: 'Merzouga' },
    descriptionKey: 'destinations.merzouga.description',
    activityKeys: ['destinations.activity.camelTrekking', 'destinations.activity.luxuryDesertCamp', 'destinations.activity.desertSafari', 'destinations.activity.sandboarding', 'destinations.activity.sunsetPhotography', 'destinations.activity.berberMusic'],
    image: '/destinations/merzouga.jpg',
  },


  {
    id: 'chefchaouen',
    name: { en: 'Chefchaouen', fr: 'Chefchaouen', ar: 'شفشاون', es: 'Chefchaouen' },
    descriptionKey: 'destinations.chefchaouen.description',
    activityKeys: ['destinations.activity.blueMedinaTour', 'destinations.activity.photographyTours', 'destinations.activity.rifMountainHiking', 'destinations.activity.localFoodTasting', 'destinations.activity.soukShopping', 'destinations.activity.natureExcursions'],
    image: '/destinations/chefchaouen.jpg',
  },
  {
    id: 'oukaimeden',
    name: { en: 'Oukaïmeden', fr: 'Oukaïmeden', ar: 'أوكايمدن', es: 'Oukaïmeden' },
    descriptionKey: 'destinations.oukaimeden.description',
    activityKeys: ['destinations.activity.skiing', 'destinations.activity.snowboarding', 'destinations.activity.snowActivities', 'destinations.activity.mountainHiking', 'destinations.activity.scenicPhotography', 'destinations.activity.mountainExcursions'],
    image: '/destinations/oukaimeden.jpg',
  },
  {
    id: 'fes',
    name: { en: 'Fes', fr: 'Fès', ar: 'فاس', es: 'Fez' },
    descriptionKey: 'destinations.fes.description',
    activityKeys: ['destinations.activity.medinaTour', 'destinations.activity.tanneryVisit', 'destinations.activity.historicalMonuments', 'destinations.activity.cookingClass', 'destinations.activity.craftWorkshops', 'destinations.activity.foodTours'],
    image: '/destinations/fes.jpg',
  },
  {
    id: 'casablanca',
    name: { en: 'Casablanca', fr: 'Casablanca', ar: 'الدار البيضاء', es: 'Casablanca' },
    descriptionKey: 'destinations.casablanca.description',
    activityKeys: ['destinations.activity.mosqueTour', 'destinations.activity.citySightseeing', 'destinations.activity.cornicheWalk', 'destinations.activity.architectureTours', 'destinations.activity.shopping', 'destinations.activity.foodTours'],
    image: '/destinations/casablanca.jpg',
  },
  {
    id: 'rabat',
    name: { en: 'Rabat', fr: 'Rabat', ar: 'الرباط', es: 'Rabat' },
    descriptionKey: 'destinations.rabat.description',
    activityKeys: ['destinations.activity.historicalCityTours', 'destinations.activity.udayasKasbahVisit', 'destinations.activity.hassanTowerVisit', 'destinations.activity.gardenWalks', 'destinations.activity.beachActivities', 'destinations.activity.culturalTours'],
    image: '/destinations/rabat.jpg',
  },
  {
    id: 'tangier',
    name: { en: 'Tangier', fr: 'Tanger', ar: 'طنجة', es: 'Tánger' },
    descriptionKey: 'destinations.tangier.description',
    activityKeys: ['destinations.activity.medinaWalkingTour', 'destinations.activity.capSpartelExcursion', 'destinations.activity.herculesCavesVisit', 'destinations.activity.coastalSightseeing', 'destinations.activity.camelRiding', 'destinations.activity.localFoodExperiences'],
    image: '/destinations/tangier.jpg',
  },
  {
    id: 'ait-ben-haddou',
    name: { en: 'Aït Ben Haddou', fr: 'Aït Ben Haddou', ar: 'آيت بن حدو', es: 'Aït Ben Haddou' },
    descriptionKey: 'destinations.ait-ben-haddou.description',
    activityKeys: ['destinations.activity.kasbahGuidedTour', 'destinations.activity.historicalWalkingTour', 'destinations.activity.filmLocationVisits', 'destinations.activity.architectureDiscovery', 'destinations.activity.photographyTours', 'destinations.activity.desertExcursions'],
    image: '/destinations/ait-ben-haddou.jpg',
  },
  {
    id: 'dades-valley',
    name: { en: 'Dades Valley', fr: 'Vallée du Dadès', ar: 'وادي دادس', es: 'Valle del Dadès' },
    descriptionKey: 'destinations.dades-valley.description',
    activityKeys: ['destinations.activity.dadesGorgeExcursion', 'destinations.activity.mountainHiking', 'destinations.activity.scenicRoadTrips', 'destinations.activity.kasbahVisits', 'destinations.activity.rockPhotography', 'destinations.activity.berberVillageDiscovery'],
    image: '/destinations/dades-valley.jpg',
  },
];


export const services = [
  {
    id: 'private-transportation',
    icon: 'Car',
   image: '/cars/SouvenirImage.png',
  },
  {
    id: 'airport-transfers',
    icon: 'Plane',
    image: '/cars/airportImage.png',
  },
  {
    id: 'morocco-excursions',
    icon: 'Map',
    image: '/cars/moroccoExcursionsImage.png',
  },
  {
    id: 'private-driver',
    icon: 'UserRound',
    image: '/cars/privateDriverImage.png',
  },
  {
    id: 'customized-trips',
    icon: 'Route',
    image: '/cars/intercityImage.png',
  },
  {
    id: 'intercity',
    icon: 'Route',
     image: '/cars/privateTransportationImage.png',
    
  },
];

export const experiences = [
  {
    id: 'viator-1',
    platform: 'viator' as const,
    title: 'Viator Experience 1',
    description: 'Discover authentic Moroccan excursions and guided tours. Book instantly with free cancellation on Viator.',
    image: '/cars/car7.jpg',
    url: 'https://www.viator.com/YOUR-VIATOR-LINK-1',
  },
  {
    id: 'viator-2',
    platform: 'viator' as const,
    title: 'Viator Experience 2',
    description: 'Private day trips from Marrakech to the Atlas Mountains and Agafay Desert. View details on Viator.',
    image: '/cars/car6.jpg',
    url: 'https://www.viator.com/YOUR-VIATOR-LINK-2',
  },
  {
    id: 'tripadvisor-1',
    platform: 'tripadvisor' as const,
    title: 'Tripadvisor Tour 1',
    description: 'Explore our top-rated private transfers and desert adventures. Read traveler reviews on Tripadvisor.',
    image: '/cars/car1.jpeg',
    url: 'https://www.tripadvisor.com/YOUR-TRIPADVISOR-LINK-1',
  },
  {
    id: 'tripadvisor-2',
    platform: 'tripadvisor' as const,
    title: 'Tripadvisor Tour 2',
    description: 'Customized Morocco itineraries with a dedicated private driver. Check availability on Tripadvisor.',
    image: '/cars/car5.jpeg',
    url: 'https://www.tripadvisor.com/YOUR-TRIPADVISOR-LINK-2',
  },
];
export const platforms = {
  tripadvisor: {
    url: 'https://www.tripadvisor.com/YOUR-TRIPADVISOR-ACCOUNT',
    image: '/platforms/tripadvisorImage.jpg',
  },
  viator: {
    url: 'https://www.viator.com/YOUR-VIATOR-ACCOUNT',
    image: '/platforms/viatorImage.jpg',
  },
  backgroundImage:
      'https://images.pexels.com/photos/3889855/pexels-photo-3889855.jpeg?auto=compress&cs=tinysrgb&w=1920',
};
export const heroImage = '/heroImage/heroimage03.png';
export const servicesImage3D = '/cars/car8.png';
export const servicesImage = '/heroImage/heroImage1.jpg';
export const contactImage = '/ville/Rabat/rabatImage5.jpeg';

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
}

const galleryCities = [
  { name: 'Marrakech', prefix: 'marrakech', count: 9 },
  { name: 'Casablanca', prefix: 'casablanca', count: 10 },
  { name: 'Chefchaouen', prefix: 'chefchaouen', count: 10 },
  { name: 'Rabat', prefix: 'rabat', count: 10 },
  { name: 'Fes', prefix: 'fes', count: 10 },
  { name: 'Merzouga', prefix: 'merzouga', count: 10 },
];

export const galleryImages: GalleryImage[] = galleryCities.flatMap((city, cityIndex) =>
  Array.from({ length: city.count }, (_, imageIndex) => ({
    id: cityIndex * 10 + imageIndex + 1,
    src: `/ville/${city.name}/${city.prefix}Image${imageIndex + 1}.jpeg`,
    alt: `${city.name}, Morocco`,
  })),
);

export const experienceImages = [
  { image: '/experiences-clients/experience1.jpeg' },
  { image: '/experiences-clients/experience11.jpeg' },
  { image: '/experiences-clients/experience10.jpeg' },
  { image: '/experiences-clients/experience4.jpeg' },
  { image: '/experiences-clients/experience5.jpeg' },
  { image: '/experiences-clients/experience7.jpeg' },
  { image: '/experiences-clients/experience3.jpeg' },
  { image: '/experiences-clients/experience2.jpeg' },
  { image: '/experiences-clients/experience6.jpeg' },
  { image: '/experiences-clients/experience8.jpeg' },
  { image: '/experiences-clients/experience9.jpeg' },
  { image: '/experiences-clients/experience6.jpeg' },
  { image: '/experiences-clients/experience12.jpg' },
  { image: '/experiences-clients/experience13.jpg' },
];

export const experienceVideo =[
  { src: '/experiences-clients/morocco-experience0.mp4' },
  { src: '/experiences-clients/morocco-experience1.mp4' },
    { src: '/experiences-clients/morocco-experience2.mp4' },
];
