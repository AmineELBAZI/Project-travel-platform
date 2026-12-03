export const business = {
  brand: 'ATLAS BY AYOUB',
  slogan: 'EXPLORE BEYOND THE ORDINARY.',
  tagline: 'Discover Morocco with Ayoub.',
  location: 'Marrakech, Morocco',
  // Configurable contact details — replace with verified values.
  whatsapp: '+212 6 61 47 91 50',
  email: '',
  languages: ['en', 'fr', 'ar'] as const,
  defaultLanguage: 'en' as const,
};

export type Language = (typeof business.languages)[number];

export const accommodations = [
  {
    id: 'airbnb-1',
    platform: 'airbnb' as const,
    titleKey: 'accommodation.listing1.title',
    descriptionKey: 'accommodation.listing1.description',
    image: '/app3/imageP3-1.jpg',
    url: 'https://ar.airbnb.com/rooms/1588423526895432275?unique_share_id=139e24ef-9504-4b56-9598-20819c547391&viralityEntryPoint=1&s=76',
  },
  {
    id: 'airbnb-2',
    platform: 'airbnb' as const,
    titleKey: 'accommodation.listing2.title',
    descriptionKey: 'accommodation.listing2.description',
    image: '/app2/imageP2-3.jpg',
    url: 'https://ar.airbnb.com/rooms/1702162817838131957?unique_share_id=0653b48d-804e-4640-89ac-46eac864c25d&viralityEntryPoint=1&s=76',
  },
  {
    id: 'airbnb-3',
    platform: 'airbnb' as const,
    titleKey: 'accommodation.listing3.title',
    descriptionKey: 'accommodation.listing3.description',
    image: '/app1/imageP1-3.jpg',
    url: 'https://ar.airbnb.com/rooms/1582098938920964165?unique_share_id=557e4421-3a3b-43ef-be84-d33b4e420caa&viralityEntryPoint=1&s=76',
  },
  {
    id: 'booking-1',
    platform: 'booking' as const,
    titleKey: 'accommodation.listing1.title',
    descriptionKey: 'accommodation.listing1.description',
    image: '/app3/imageP3-3.jpg',
    url: 'https://www.booking.com/Pulse-PcaHn4',
  },
  {
    id: 'booking-2',
    platform: 'booking' as const,
    titleKey: 'accommodation.listing2.title',
    descriptionKey: 'accommodation.listing2.description',
    image: '/app2/imageP2-2.jpg',
    url: 'https://www.booking.com/Pulse-eySeEa',
  },
  {
    id: 'booking-3',
    platform: 'booking' as const,
    titleKey: 'accommodation.listing3.title',
    descriptionKey: 'accommodation.listing3.description',
    image: '/app1/imageP1-4.jpg',
    url: 'https://www.booking.com/Pulse-EkD6P1',
  },
];

export const destinations = [
  {
    id: 'marrakech',
    name: { en: 'Marrakech', fr: 'Marrakech', ar: 'مراكش' },
    descriptionKey: 'destinations.marrakech.description',
    activityKeys: ['destinations.activity.medinaTour', 'destinations.activity.quadBiking', 'destinations.activity.hotAirBalloon', 'destinations.activity.camelRide', 'destinations.activity.cookingClass', 'destinations.activity.traditionalHammam'],
    image: '/destinations/marrakech.jpg',
  },
  {
    id: 'atlas',
    name: { en: 'Atlas Mountains', fr: "Montagnes de l'Atlas", ar: 'جبال الأطلس' },
    descriptionKey: 'destinations.atlas.description',
    activityKeys: ['destinations.activity.mountainHiking', 'destinations.activity.berberVillageVisits', 'destinations.activity.guidedTrekking', 'destinations.activity.traditionalLunch', 'destinations.activity.waterfallExcursions', 'destinations.activity.photographyTours'],
    image: '/destinations/atlas.jpg',
  },
  {
    id: 'agafay',
    name: { en: 'Agafay Desert', fr: "Désert d'Agafay", ar: 'صحراء أكفاي' },
    descriptionKey: 'destinations.agafay.description',
    activityKeys: ['destinations.activity.camelRiding', 'destinations.activity.quadBiking', 'destinations.activity.buggyAdventures', 'destinations.activity.desertDinner', 'destinations.activity.poolDayPass', 'destinations.activity.sunsetExperience'],
    image: '/destinations/agafay.jpg',
  },
  {
    id: 'essaouira',
    name: { en: 'Essaouira', fr: 'Essaouira', ar: 'الصويرة' },
    descriptionKey: 'destinations.essaouira.description',
    activityKeys: ['destinations.activity.medinaWalkingTour', 'destinations.activity.horseRiding', 'destinations.activity.surfing', 'destinations.activity.kitesurfing', 'destinations.activity.seafoodTasting', 'destinations.activity.beachActivities'],
    image: '/destinations/essaouira.jpg',
  },
  {
    id: 'ouarzazate',
    name: { en: 'Ouarzazate', fr: 'Ouarzazate', ar: 'ورزازات' },
    descriptionKey: 'destinations.ouarzazate.description',
    activityKeys: ['destinations.activity.kasbahTours', 'destinations.activity.filmStudioVisits', 'destinations.activity.desertExcursions', 'destinations.activity.fourByFourAdventures', 'destinations.activity.culturalTours', 'destinations.activity.photographyTours'],
    image: '/destinations/ouarzazate.jpg',
  },
  {
    id: 'ourika',
    name: { en: 'Ourika Valley', fr: "Vallée de l'Ourika", ar: 'وادي أوريكا' },
    descriptionKey: 'destinations.ourika.description',
    activityKeys: ['destinations.activity.waterfallHiking', 'destinations.activity.berberVillageVisits', 'destinations.activity.riversideLunch', 'destinations.activity.mountainTrekking', 'destinations.activity.traditionalMarkets', 'destinations.activity.naturePhotography'],
    image: '/destinations/ourika.jpg',
  },
  {
    id: 'merzouga',
    name: { en: 'Merzouga', fr: 'Merzouga', ar: 'مرزوكة' },
    descriptionKey: 'destinations.merzouga.description',
    activityKeys: ['destinations.activity.camelTrekking', 'destinations.activity.luxuryDesertCamp', 'destinations.activity.desertSafari', 'destinations.activity.sandboarding', 'destinations.activity.sunsetPhotography', 'destinations.activity.berberMusic'],
    image: '/destinations/merzouga.jpg',
  },


  {
    id: 'chefchaouen',
    name: { en: 'Chefchaouen', fr: 'Chefchaouen', ar: 'شفشاون' },
    descriptionKey: 'destinations.chefchaouen.description',
    activityKeys: ['destinations.activity.blueMedinaTour', 'destinations.activity.photographyTours', 'destinations.activity.rifMountainHiking', 'destinations.activity.localFoodTasting', 'destinations.activity.soukShopping', 'destinations.activity.natureExcursions'],
    image: '/destinations/chefchaouen.jpg',
  },
  {
    id: 'oukaimeden',
    name: { en: 'Oukaïmeden', fr: 'Oukaïmeden', ar: 'أوكايمدن' },
    descriptionKey: 'destinations.oukaimeden.description',
    activityKeys: ['destinations.activity.skiing', 'destinations.activity.snowboarding', 'destinations.activity.snowActivities', 'destinations.activity.mountainHiking', 'destinations.activity.scenicPhotography', 'destinations.activity.mountainExcursions'],
    image: '/destinations/oukaimeden.jpg',
  },
  {
    id: 'fes',
    name: { en: 'Fes', fr: 'Fès', ar: 'فاس' },
    descriptionKey: 'destinations.fes.description',
    activityKeys: ['destinations.activity.medinaTour', 'destinations.activity.tanneryVisit', 'destinations.activity.historicalMonuments', 'destinations.activity.cookingClass', 'destinations.activity.craftWorkshops', 'destinations.activity.foodTours'],
    image: '/destinations/fes.jpg',
  },
  {
    id: 'casablanca',
    name: { en: 'Casablanca', fr: 'Casablanca', ar: 'الدار البيضاء' },
    descriptionKey: 'destinations.casablanca.description',
    activityKeys: ['destinations.activity.mosqueTour', 'destinations.activity.citySightseeing', 'destinations.activity.cornicheWalk', 'destinations.activity.architectureTours', 'destinations.activity.shopping', 'destinations.activity.foodTours'],
    image: '/destinations/casablanca.jpg',
  },
  {
    id: 'rabat',
    name: { en: 'Rabat', fr: 'Rabat', ar: 'الرباط' },
    descriptionKey: 'destinations.rabat.description',
    activityKeys: ['destinations.activity.historicalCityTours', 'destinations.activity.udayasKasbahVisit', 'destinations.activity.hassanTowerVisit', 'destinations.activity.gardenWalks', 'destinations.activity.beachActivities', 'destinations.activity.culturalTours'],
    image: '/destinations/rabat.jpg',
  },
  {
    id: 'tangier',
    name: { en: 'Tangier', fr: 'Tanger', ar: 'طنجة' },
    descriptionKey: 'destinations.tangier.description',
    activityKeys: ['destinations.activity.medinaWalkingTour', 'destinations.activity.capSpartelExcursion', 'destinations.activity.herculesCavesVisit', 'destinations.activity.coastalSightseeing', 'destinations.activity.camelRiding', 'destinations.activity.localFoodExperiences'],
    image: '/destinations/tangier.jpg',
  },
  {
    id: 'ait-ben-haddou',
    name: { en: 'Aït Ben Haddou', fr: 'Aït Ben Haddou', ar: 'آيت بن حدو' },
    descriptionKey: 'destinations.ait-ben-haddou.description',
    activityKeys: ['destinations.activity.kasbahGuidedTour', 'destinations.activity.historicalWalkingTour', 'destinations.activity.filmLocationVisits', 'destinations.activity.architectureDiscovery', 'destinations.activity.photographyTours', 'destinations.activity.desertExcursions'],
    image: '/destinations/ait-ben-haddou.jpg',
  },
  {
    id: 'dades-valley',
    name: { en: 'Dades Valley', fr: 'Vallée du Dadès', ar: 'وادي دادس' },
    descriptionKey: 'destinations.dades-valley.description',
    activityKeys: ['destinations.activity.dadesGorgeExcursion', 'destinations.activity.mountainHiking', 'destinations.activity.scenicRoadTrips', 'destinations.activity.kasbahVisits', 'destinations.activity.rockPhotography', 'destinations.activity.berberVillageDiscovery'],
    image: '/destinations/dades-valley.jpg',
  },
];


export const services = [
  {
    id: 'private-transportation',
    icon: 'Car',
    image:  '/cars/car2.jpeg',
  },
  {
    id: 'airport-transfers',
    icon: 'Plane',
    image: '/cars/car4.jpg',
  },
  {
    id: 'morocco-excursions',
    icon: 'Map',
    image: '/cars/car7.jpg',
  },
  {
    id: 'private-driver',
    icon: 'UserRound',
    image: '/cars/car5.jpeg',
  },
  {
    id: 'customized-trips',
    icon: 'Route',
    image:  '/cars/car6.jpg',
  },
  {
    id: 'holiday-apartments',
    icon: 'Building2',
    image: '/app1/imageP1-1.jpg',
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
export const contactImage = '/heroImage/ContactImage.jpg';

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
}

export const galleryImages: GalleryImage[] = [
  { id: 1, src: '/gallery/image-01.jpg', alt: 'Morocco landscape' },
  { id: 2, src: '/gallery/image-02.jpg', alt: 'Morocco landscape' },
  { id: 3, src: '/gallery/image-03.jpg', alt: 'Morocco landscape' },
  { id: 4, src: '/gallery/image-04.jpg', alt: 'Morocco landscape' },
  { id: 5, src: '/gallery/image-05.jpg', alt: 'Morocco landscape' },
  { id: 6, src: '/gallery/image-06.jpg', alt: 'Morocco landscape' },
  { id: 7, src: '/gallery/image-07.jpg', alt: 'Morocco landscape' },
  { id: 8, src: '/gallery/image-08.jpg', alt: 'Morocco landscape' },
  { id: 9, src: '/gallery/image-09.jpg', alt: 'Morocco landscape' },
  { id: 10, src: '/gallery/image-10.jpg', alt: 'Morocco landscape' },
  { id: 11, src: '/gallery/image-11.jpg', alt: 'Morocco landscape' },
  { id: 12, src: '/gallery/image-12.jpg', alt: 'Morocco landscape' },
  { id: 13, src: '/gallery/image-13.jpg', alt: 'Morocco landscape' },
  { id: 14, src: '/gallery/image-14.jpg', alt: 'Morocco landscape' },
  { id: 15, src: '/gallery/image-15.jpg', alt: 'Morocco landscape' },
  { id: 16, src: '/gallery/image-16.jpg', alt: 'Morocco landscape' },
  { id: 17, src: '/gallery/image-17.jpg', alt: 'Morocco landscape' },
  { id: 18, src: '/gallery/image-18.jpg', alt: 'Morocco landscape' },
  { id: 19, src: '/gallery/image-19.jpg', alt: 'Morocco landscape' },
  { id: 20, src: '/gallery/image-20.jpg', alt: 'Morocco landscape' },
  { id: 21, src: '/gallery/image-21.jpg', alt: 'Morocco landscape' },
  { id: 22, src: '/gallery/image-22.jpg', alt: 'Morocco landscape' },
  { id: 23, src: '/gallery/image-23.jpg', alt: 'Morocco landscape' },
  { id: 24, src: '/gallery/image-24.jpg', alt: 'Morocco landscape' },
  { id: 25, src: '/gallery/image-25.jpg', alt: 'Morocco landscape' },
  { id: 26, src: '/gallery/image-26.jpg', alt: 'Morocco landscape' },
  { id: 27, src: '/gallery/image-27.jpg', alt: 'Morocco landscape' },
  { id: 28, src: '/gallery/image-28.jpg', alt: 'Morocco landscape' },
  { id: 29, src: '/gallery/image-29.jpg', alt: 'Morocco landscape' },
  { id: 30, src: '/gallery/image-30.jpg', alt: 'Morocco landscape' },
];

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
