import type { Language } from './business';

export type TranslationKey =
    | 'brand.slogan'
    | 'nav.home'
    | 'nav.about'
    | 'nav.experiences'
    | 'nav.services'
    | 'nav.contact'
    | 'nav.bookNow'
    | 'hero.title'
    | 'hero.description'
    | 'hero.exploreServices'
    | 'intro.title'
    | 'intro.body1'
    | 'intro.body2'
    | 'featured.title'
    | 'featured.subtitle'
    | 'experience.marrakech'
    | 'experience.atlas'
    | 'experience.ourika'
    | 'experience.essaouira'
    | 'experience.sahara'
    | 'experience.agafay'
    | 'experience.kasbah'
    | 'experience.custom'
    | 'experience.custom.description'
    | 'desert.title'
    | 'desert.subtitle'
    | 'destinations.title'
    | 'destinations.subtitle'
    | 'citiesGallery.eyebrow'
    | 'citiesGallery.title'
    | 'citiesGallery.subtitle'
    | 'citiesGallery.hint'
    | 'citiesGallery.count'
    | 'citiesGallery.previousImage'
    | 'citiesGallery.nextImage'
    | 'citiesGallery.marrakech'
    | 'citiesGallery.casablanca'
    | 'citiesGallery.chefchaouen'
    | 'citiesGallery.rabat'
    | 'citiesGallery.fes'
    | 'citiesGallery.merzouga'
    | 'destinations.marrakech.description'
    | 'destinations.atlas.description'
    | 'destinations.agafay.description'
    | 'destinations.essaouira.description'
    | 'destinations.ouarzazate.description'
    | 'destinations.ourika.description'
    | 'destinations.merzouga.description'
    | 'destinations.chefchaouen.description'
    | 'destinations.oukaimeden.description'
    | 'destinations.fes.description'
    | 'destinations.casablanca.description'
    | 'destinations.rabat.description'
    | 'destinations.tangier.description'
    | 'destinations.ait-ben-haddou.description'
    | 'destinations.dades-valley.description'
    | 'destinations.activity.medinaTour'
    | 'destinations.activity.quadBiking'
    | 'destinations.activity.hotAirBalloon'
    | 'destinations.activity.camelRide'
    | 'destinations.activity.cookingClass'
    | 'destinations.activity.traditionalHammam'
    | 'destinations.activity.mountainHiking'
    | 'destinations.activity.berberVillageVisits'
    | 'destinations.activity.guidedTrekking'
    | 'destinations.activity.traditionalLunch'
    | 'destinations.activity.waterfallExcursions'
    | 'destinations.activity.photographyTours'
    | 'destinations.activity.camelRiding'
    | 'destinations.activity.buggyAdventures'
    | 'destinations.activity.desertDinner'
    | 'destinations.activity.poolDayPass'
    | 'destinations.activity.sunsetExperience'
    | 'destinations.activity.medinaWalkingTour'
    | 'destinations.activity.horseRiding'
    | 'destinations.activity.surfing'
    | 'destinations.activity.kitesurfing'
    | 'destinations.activity.seafoodTasting'
    | 'destinations.activity.beachActivities'
    | 'destinations.activity.kasbahTours'
    | 'destinations.activity.filmStudioVisits'
    | 'destinations.activity.desertExcursions'
    | 'destinations.activity.fourByFourAdventures'
    | 'destinations.activity.culturalTours'
    | 'destinations.activity.waterfallHiking'
    | 'destinations.activity.riversideLunch'
    | 'destinations.activity.mountainTrekking'
    | 'destinations.activity.traditionalMarkets'
    | 'destinations.activity.naturePhotography'
    | 'destinations.activity.camelTrekking'
    | 'destinations.activity.luxuryDesertCamp'
    | 'destinations.activity.desertSafari'
    | 'destinations.activity.sandboarding'
    | 'destinations.activity.sunsetPhotography'
    | 'destinations.activity.berberMusic'
    | 'destinations.activity.blueMedinaTour'
    | 'destinations.activity.rifMountainHiking'
    | 'destinations.activity.localFoodTasting'
    | 'destinations.activity.soukShopping'
    | 'destinations.activity.natureExcursions'
    | 'destinations.activity.skiing'
    | 'destinations.activity.snowboarding'
    | 'destinations.activity.snowActivities'
    | 'destinations.activity.scenicPhotography'
    | 'destinations.activity.mountainExcursions'
    | 'destinations.activity.tanneryVisit'
    | 'destinations.activity.historicalMonuments'
    | 'destinations.activity.craftWorkshops'
    | 'destinations.activity.foodTours'
    | 'destinations.activity.mosqueTour'
    | 'destinations.activity.citySightseeing'
    | 'destinations.activity.cornicheWalk'
    | 'destinations.activity.architectureTours'
    | 'destinations.activity.shopping'
    | 'destinations.activity.historicalCityTours'
    | 'destinations.activity.udayasKasbahVisit'
    | 'destinations.activity.hassanTowerVisit'
    | 'destinations.activity.gardenWalks'
    | 'destinations.activity.capSpartelExcursion'
    | 'destinations.activity.herculesCavesVisit'
    | 'destinations.activity.coastalSightseeing'
    | 'destinations.activity.localFoodExperiences'
    | 'destinations.activity.kasbahGuidedTour'
    | 'destinations.activity.historicalWalkingTour'
    | 'destinations.activity.filmLocationVisits'
    | 'destinations.activity.architectureDiscovery'
    | 'destinations.activity.dadesGorgeExcursion'
    | 'destinations.activity.scenicRoadTrips'
    | 'destinations.activity.kasbahVisits'
    | 'destinations.activity.rockPhotography'
    | 'destinations.activity.berberVillageDiscovery'
    | 'why.title'
    | 'why.subtitle'
    | 'why.personalized.title'
    | 'why.personalized.body'
    | 'why.comfort.title'
    | 'why.comfort.body'
    | 'why.communication.title'
    | 'why.communication.body'
    | 'why.flexible.title'
    | 'why.flexible.body'
    | 'why.discovery.title'
    | 'why.discovery.body'
    | 'cta.title'
    | 'cta.subtitle'
    | 'cta.explore'
    | 'cta.contact'
    | 'footer.description'
    | 'footer.navigation'
    | 'footer.transportation'
    | 'footer.contact'
    | 'footer.rights'
    | 'footer.tagline'
    | 'services.tourism.title'
    | 'services.tourism.subtitle'
    | 'services.gallery.title'
    | 'services.transport.title'
    | 'services.transport.subtitle'
    | 'services.contactWhatsapp'
    | 'service.private-transportation.title'
    | 'service.private-transportation.body'
    | 'service.airport-transfers.title'
    | 'service.airport-transfers.body'
    | 'service.hotel-transfers.title'
    | 'service.hotel-transfers.body'
    | 'service.morocco-excursions.title'
    | 'service.morocco-excursions.body'
    | 'service.private-driver.title'
    | 'service.private-driver.body'
    | 'service.customized-trips.title'
    | 'service.customized-trips.body'
    | 'service.intercity.title'
    | 'service.intercity.body'
    | 'service.airport.body'
    | 'service.customized-journeys.body'
    | 'contact.title'
    | 'contact.subtitle'
    | 'contact.fullName'
    | 'contact.email'
    | 'contact.phone'
    | 'contact.service'
    | 'contact.destination'
    | 'contact.travelDate'
    | 'contact.travelers'
    | 'contact.message'
    | 'contact.send'
    | 'contact.info'
    | 'contact.location'
    | 'contact.address'
    | 'contact.emailLabel'
    | 'contact.whatsappLabel'
    | 'contact.required'
    | 'contact.invalidEmail'
    | 'contact.invalidPhone'
    | 'contact.selectService'
    | 'contact.selectDestination'
    | 'contact.whatsappNote'
    | 'contact.configureWhatsapp'
    | 'common.learnMore'
    | 'whatsapp.floating'
    | 'whatsapp.configure'
    | 'platforms.badge'
    | 'platforms.titlePrefix'
    | 'platforms.titleHighlight'
    | 'platforms.titleSuffix'
    | 'platforms.description'
    | 'platforms.trust1'
    | 'platforms.trust2'
    | 'platforms.trust3'
    | 'platforms.tagline'
    | 'platforms.cta'
    | 'platforms.tripadvisor.desc'
    | 'platforms.tripadvisor.cta'
    | 'platforms.viator.desc'
    | 'platforms.viator.cta'
    | 'services.partner.tagline'
    | 'services.partner.titlePrefix'
    | 'services.partner.titleHighlight'
    | 'services.partner.description'
    | 'services.offered'
    | 'services.tripadvisor.service1'
    | 'services.tripadvisor.service2'
    | 'services.tripadvisor.service3'
    | 'services.tripadvisor.service4'
    | 'services.viator.service1'
    | 'services.viator.service2'
    | 'services.viator.service3'
    | 'services.viator.service4'
    | 'services.custom.prompt'
    | 'services.custom.cta'
    | 'contact.supportHours'
    | 'contact.languages'
    | 'package.eyebrow'
    | 'package.title'
    | 'package.description'
    | 'package.price'
    | 'package.perPerson'
    | 'package.transport.title'
    | 'package.transport.body'
    | 'package.quad.title'
    | 'package.quad.body'
    | 'package.camel.title'
    | 'package.camel.body'
    | 'package.dinner.title'
    | 'package.dinner.body'
    | 'package.book'
    | 'package.whatsappMessage'
    | 'package.image.desert'
    | 'package.image.camel'
    | 'package.image.transport'
    | 'package.image.dinner';

const en: Record<TranslationKey, string> = {
  'brand.slogan': 'Discover Morocco, Experience the Difference.',
  'nav.home': 'Home',
  'nav.about': 'About',
  'nav.experiences': 'Experiences',
  'nav.services': 'Services',
  'nav.contact': 'Contact',
  'nav.bookNow': 'Book Now',
  'hero.title': 'Discover the Magic of Morocco',
  'hero.description': 'Experience Morocco through private tours, unforgettable adventures, and personalized journeys with Abdelilah.',
  'hero.exploreServices': 'Explore Our Experiences',
  'intro.title': 'Your Private Gateway to Morocco',
  'intro.body1': 'Based in Marrakech, EMAD EXCLUSIVE TOURS brings together deep local knowledge and genuine Moroccan hospitality to make every journey feel personal.',
  'intro.body2': 'From the Atlas foothills to the desert and the Atlantic coast, your itinerary is shaped around your interests, your pace, and your comfort.',
  'featured.title': 'Featured Services',
  'featured.subtitle': 'Everything you need for a seamless Moroccan journey, in one place.',
  'experience.marrakech': 'Marrakech City Tours',
  'experience.atlas': 'Atlas Mountains Excursions',
  'experience.ourika': 'Ourika Valley',
  'experience.essaouira': 'Essaouira Day Trips',
  'experience.sahara': 'Sahara Desert Adventures',
  'experience.agafay': 'Agafay Desert Experiences',
  'experience.kasbah': 'Ouarzazate & Aït Ben Haddou',
  'experience.custom': 'Customized Private Tours',
  'experience.custom.description': 'Tell us what inspires you and we will shape a private Moroccan journey around your interests, timing, and travel style.',
  'desert.title': 'Desert Adventures, Your Way',
  'desert.subtitle': 'From quad rides across the Agafay landscape to golden-hour sunsets and relaxed evenings, discover the desert at your own pace.',
  'destinations.title': 'Popular Destinations',
  'destinations.subtitle': 'Explore the most breathtaking corners of Morocco.',
  'citiesGallery.eyebrow': 'The colors of Morocco',
  'citiesGallery.title': 'Six cities. Six different worlds.',
  'citiesGallery.subtitle': 'From medinas washed in blue to the golden edge of the Sahara, find the city that calls to you.',
  'citiesGallery.hint': 'Hover to fan the cards; use the arrows to browse the photos',
  'citiesGallery.count': 'destinations',
  'citiesGallery.previousImage': 'Previous photo',
  'citiesGallery.nextImage': 'Next photo',
  'citiesGallery.marrakech': 'The Red City',
  'citiesGallery.casablanca': 'The White City',
  'citiesGallery.chefchaouen': 'The Blue City',
  'citiesGallery.rabat': 'The Green City',
  'citiesGallery.fes': 'The Brown City',
  'citiesGallery.merzouga': 'The Golden Desert',
  'destinations.marrakech.description': 'Discover the Red City, explore its colorful souks, historic palaces and lively squares. Experience the magic of Moroccan culture and traditions.',
  'destinations.atlas.description': 'Escape to the breathtaking Atlas Mountains, discover traditional Berber villages, dramatic landscapes and spectacular mountain views.',
  'destinations.agafay.description': 'Experience the magic of Agafay Desert with golden rocky landscapes, unforgettable sunsets and authentic desert adventures just outside Marrakech.',
  'destinations.essaouira.description': 'Explore the charming coastal city of Essaouira, famous for its historic medina, fresh seafood, beautiful beaches and relaxed Atlantic atmosphere.',
  'destinations.ouarzazate.description': 'Discover the gateway to the Sahara, explore ancient kasbahs, desert landscapes and famous movie locations surrounded by breathtaking scenery.',
  'destinations.ourika.description': 'Enjoy a refreshing escape in Ourika Valley, surrounded by green landscapes, mountain villages, flowing rivers and beautiful waterfalls.',
  'destinations.merzouga.description': 'Experience the incredible Sahara Desert, walk across golden sand dunes, enjoy camel trekking and spend magical nights under the stars.',
  'destinations.chefchaouen.description': 'Wander through the magical Blue Pearl of Morocco, discover charming blue streets, mountain scenery and authentic local culture.',
  'destinations.oukaimeden.description': 'Discover one of Morocco’s highest mountain resorts, famous for snowy winter landscapes, spectacular views and exciting outdoor adventures.',
  'destinations.fes.description': 'Travel back in time in the ancient city of Fes, explore its UNESCO-listed medina, historic madrasas, traditional tanneries and rich Moroccan heritage.',
  'destinations.casablanca.description': 'Discover Morocco’s modern coastal metropolis, admire the magnificent Hassan II Mosque, explore lively neighborhoods and enjoy oceanfront views.',
  'destinations.rabat.description': 'Explore Morocco’s elegant capital, discover historic monuments, beautiful gardens, the Kasbah of the Udayas and charming Atlantic coastlines.',
  'destinations.tangier.description': 'Discover the gateway between Europe and Africa, where the Mediterranean meets the Atlantic. Explore historic streets, coastal views and vibrant culture.',
  'destinations.ait-ben-haddou.description': 'Step into Morocco’s cinematic past at this UNESCO-listed fortified village, famous for its ancient earthen architecture and unforgettable desert scenery.',
  'destinations.dades-valley.description': 'Explore the spectacular Dades Valley, famous for its dramatic rock formations, winding mountain roads, traditional kasbahs and breathtaking natural scenery.',
  'destinations.activity.medinaTour': 'Medina Guided Tour',
  'destinations.activity.quadBiking': 'Quad Biking',
  'destinations.activity.hotAirBalloon': 'Hot Air Balloon Ride',
  'destinations.activity.camelRide': 'Camel Ride',
  'destinations.activity.cookingClass': 'Cooking Class',
  'destinations.activity.traditionalHammam': 'Traditional Hammam',
  'destinations.activity.mountainHiking': 'Mountain Hiking',
  'destinations.activity.berberVillageVisits': 'Berber Village Visits',
  'destinations.activity.guidedTrekking': 'Guided Trekking',
  'destinations.activity.traditionalLunch': 'Traditional Lunch',
  'destinations.activity.waterfallExcursions': 'Waterfall Excursions',
  'destinations.activity.photographyTours': 'Photography Tours',
  'destinations.activity.camelRiding': 'Camel Riding',
  'destinations.activity.buggyAdventures': 'Buggy Adventures',
  'destinations.activity.desertDinner': 'Desert Dinner',
  'destinations.activity.poolDayPass': 'Swimming Pool Day Pass',
  'destinations.activity.sunsetExperience': 'Sunset Experience',
  'destinations.activity.medinaWalkingTour': 'Medina Walking Tour',
  'destinations.activity.horseRiding': 'Horse Riding',
  'destinations.activity.surfing': 'Surfing',
  'destinations.activity.kitesurfing': 'Kitesurfing',
  'destinations.activity.seafoodTasting': 'Seafood Tasting',
  'destinations.activity.beachActivities': 'Beach Activities',
  'destinations.activity.kasbahTours': 'Kasbah Tours',
  'destinations.activity.filmStudioVisits': 'Film Studio Visits',
  'destinations.activity.desertExcursions': 'Desert Excursions',
  'destinations.activity.fourByFourAdventures': '4x4 Adventures',
  'destinations.activity.culturalTours': 'Cultural Tours',
  'destinations.activity.waterfallHiking': 'Waterfall Hiking',
  'destinations.activity.riversideLunch': 'Riverside Lunch',
  'destinations.activity.mountainTrekking': 'Mountain Trekking',
  'destinations.activity.traditionalMarkets': 'Traditional Markets',
  'destinations.activity.naturePhotography': 'Nature Photography',
  'destinations.activity.camelTrekking': 'Camel Trekking',
  'destinations.activity.luxuryDesertCamp': 'Luxury Desert Camp',
  'destinations.activity.desertSafari': '4x4 Desert Safari',
  'destinations.activity.sandboarding': 'Sandboarding',
  'destinations.activity.sunsetPhotography': 'Sunset Photography',
  'destinations.activity.berberMusic': 'Traditional Berber Music',
  'destinations.activity.blueMedinaTour': 'Blue Medina Walking Tour',
  'destinations.activity.rifMountainHiking': 'Rif Mountain Hiking',
  'destinations.activity.localFoodTasting': 'Local Food Tasting',
  'destinations.activity.soukShopping': 'Shopping in Souks',
  'destinations.activity.natureExcursions': 'Nature Excursions',
  'destinations.activity.skiing': 'Skiing',
  'destinations.activity.snowboarding': 'Snowboarding',
  'destinations.activity.snowActivities': 'Snow Activities',
  'destinations.activity.scenicPhotography': 'Scenic Photography',
  'destinations.activity.mountainExcursions': 'Mountain Excursions',
  'destinations.activity.tanneryVisit': 'Traditional Tanneries Visit',
  'destinations.activity.historicalMonuments': 'Historical Monuments',
  'destinations.activity.craftWorkshops': 'Craft Workshops',
  'destinations.activity.foodTours': 'Food Tours',
  'destinations.activity.mosqueTour': 'Hassan II Mosque Tour',
  'destinations.activity.citySightseeing': 'City Sightseeing',
  'destinations.activity.cornicheWalk': 'Corniche Walk',
  'destinations.activity.architectureTours': 'Architecture Tours',
  'destinations.activity.shopping': 'Shopping Experiences',
  'destinations.activity.historicalCityTours': 'Historical City Tours',
  'destinations.activity.udayasKasbahVisit': 'Kasbah of the Udayas Visit',
  'destinations.activity.hassanTowerVisit': 'Hassan Tower Visit',
  'destinations.activity.gardenWalks': 'Garden Walks',
  'destinations.activity.capSpartelExcursion': 'Cap Spartel Excursion',
  'destinations.activity.herculesCavesVisit': 'Hercules Caves Visit',
  'destinations.activity.coastalSightseeing': 'Coastal Sightseeing',
  'destinations.activity.localFoodExperiences': 'Local Food Experiences',
  'destinations.activity.kasbahGuidedTour': 'Kasbah Guided Tour',
  'destinations.activity.historicalWalkingTour': 'Historical Walking Tour',
  'destinations.activity.filmLocationVisits': 'Film Location Visits',
  'destinations.activity.architectureDiscovery': 'Traditional Architecture Discovery',
  'destinations.activity.dadesGorgeExcursion': 'Dades Gorge Excursion',
  'destinations.activity.scenicRoadTrips': 'Scenic Road Trips',
  'destinations.activity.kasbahVisits': 'Kasbah Visits',
  'destinations.activity.rockPhotography': 'Rock Formation Photography',
  'destinations.activity.berberVillageDiscovery': 'Berber Village Discovery',
  'why.title': 'Why Choose Us',
  'why.subtitle': 'Travel with confidence, comfort and a local you can trust.',
  'why.personalized.title': 'Personalized Travel',
  'why.personalized.body': 'Every itinerary is tailored to your interests, pace and budget — no cookie-cutter tours.',
  'why.comfort.title': 'Comfortable Transportation',
  'why.comfort.body': 'Modern, air-conditioned vehicles driven by experienced, English-speaking drivers.',
  'why.communication.title': 'Easy Communication',
  'why.communication.body': 'Reachable on WhatsApp in minutes. Quick, clear and friendly responses every time.',
  'why.flexible.title': 'Flexible Arrangements',
  'why.flexible.body': 'Plans change. We adapt on the go with no rigid schedules or hidden fees.',
  'why.discovery.title': 'Moroccan Discovery',
  'why.discovery.body': 'Hidden gems, local food and authentic culture that most travelers never see.',
  'cta.title': 'Ready to Discover Morocco?',
  'cta.subtitle': "Let's plan your perfect trip together. Reach out today and start your journey.",
  'cta.explore': 'Explore Services',
  'cta.contact': 'Contact Us',
  'footer.description': 'EMAD EXCLUSIVE TOURS is your Marrakech-based partner for private transportation and memorable excursions across Morocco.',
  'footer.navigation': 'Navigation',
  'footer.transportation': 'Transportation',
  'footer.contact': 'Contact',
  'footer.rights': 'All rights reserved.',
  'footer.tagline': 'Discover Morocco, Experience the Difference.',
  'services.tourism.title': 'Tourism & Excursions',
  'services.tourism.subtitle': 'Discover Morocco\'s most iconic and hidden destinations.',
  'services.gallery.title': 'Discover the Beauty of Morocco',
  'services.transport.title': 'Transportation',
  'services.transport.subtitle': 'Private airport, hotel, and intercity transfers with a professional driver and the freedom to travel at your own pace.',
  'services.contactWhatsapp': 'Contact on WhatsApp',
  'service.private-transportation.title': 'Private Transportation',
  'service.private-transportation.body': 'Travel in comfort with a private vehicle and driver, available for half-day or full-day bookings across Marrakech and beyond.',
  'service.airport-transfers.title': 'Airport Transfers',
  'service.airport-transfers.body': 'Stress-free pickup and drop-off at Marrakech Menara Airport, with meet-and-greet and luggage assistance included.',
  'service.hotel-transfers.title': 'Hotel Transfers',
  'service.hotel-transfers.body': 'Convenient private transfers between your hotel, the airport, and the places you want to explore.',
  'service.morocco-excursions.title': 'Morocco Excursions',
  'service.morocco-excursions.body': 'Guided day trips and multi-day adventures to the Sahara, Atlas Mountains, Essaouira and more.',
  'service.private-driver.title': 'Private Driver',
  'service.private-driver.body': 'A dedicated, professional English-speaking driver at your service for the duration of your stay.',
  'service.customized-trips.title': 'Customized Trips',
  'service.customized-trips.body': 'Tailor-made itineraries built around your interests, schedule and budget — your trip, your way.',
  'service.intercity.title': 'Intercity Transfers',
  'service.intercity.body': 'Travel comfortably between cities across Morocco with a private vehicle and professional driver.',
  'service.airport.body': 'Enjoy a smooth and stress-free journey with our private airport transfer service. We provide reliable pick-up and drop-off between Marrakech Menara Airport and your hotel, riad, apartment, or any destination in Morocco.',
  'service.customized-journeys.body': 'Discover Morocco your way with our customized private journeys. Whether you dream of exploring vibrant cities, discovering hidden villages.',
  'contact.title': 'Get in Touch',
  'contact.subtitle': 'Tell us about your trip and we\'ll get back to you on WhatsApp.',
  'contact.fullName': 'Full Name',
  'contact.email': 'Email',
  'contact.phone': 'Phone Number',
  'contact.service': 'Service',
  'contact.destination': 'Destination',
  'contact.travelDate': 'Travel Date',
  'contact.travelers': 'Number of Travelers',
  'contact.message': 'Message',
  'contact.send': 'Send via WhatsApp',
  'contact.info': 'Contact Information',
  'contact.location': 'Marrakech, Morocco',
  'contact.address': 'Address',
  'contact.emailLabel': 'Email',
  'contact.whatsappLabel': 'WhatsApp',
  'contact.required': 'This field is required.',
  'contact.invalidEmail': 'Please enter a valid email address.',
  'contact.invalidPhone': 'Please enter a valid phone number.',
  'contact.selectService': 'Select a service',
  'contact.selectDestination': 'Select a destination (optional)',
  'contact.whatsappNote': 'Your message will open in WhatsApp ready to send. Nothing is sent automatically.',
  'contact.configureWhatsapp': 'WhatsApp is not configured yet. Please contact us by email.',
  'common.learnMore': 'Learn More',
  'whatsapp.floating': 'Chat on WhatsApp',
  'whatsapp.configure': 'Configure a WhatsApp number to enable chat.',
  'platforms.badge': 'OFFICIAL PARTNERS',
  'platforms.titlePrefix': 'Trusted Platforms for Your ',
  'platforms.titleHighlight': 'Moroccan',
  'platforms.titleSuffix': ' Adventure',
  'platforms.description': 'Discover our experiences, read traveler reviews and book your next adventure through our trusted partners.',
  'platforms.trust1': 'Trusted Reviews',
  'platforms.trust2': 'Real Traveler Experiences',
  'platforms.trust3': 'Secure Bookings',
  'platforms.tagline': 'Explore Morocco with Confidence',
  'platforms.cta': 'Plan Your Custom Trip',
  'platforms.tripadvisor.desc': 'Read reviews and discover unforgettable experiences.',
  'platforms.tripadvisor.cta': 'Visit Tripadvisor',
  'platforms.viator.desc': 'Explore our tours and activities.',
  'platforms.viator.cta': 'Visit Viator',
  'services.partner.tagline': 'GLOBAL REACH & TRUST',
  'services.partner.titlePrefix': 'Book Our Services via',
  'services.partner.titleHighlight': 'Trusted Platforms',
  'services.partner.description': "We partner with the world's leading travel platforms to ensure secure booking, verified reviews, and unforgettable experiences across Morocco.",
  'services.offered': 'Services Offered',
  'services.tripadvisor.service1': 'Full Day Desert & Oasis Excursions',
  'services.tripadvisor.service2': 'Guided Cultural & Historical Tours',
  'services.tripadvisor.service3': 'Verified Traveler Reviews & Top-Rated Badge',
  'services.tripadvisor.service4': 'Exclusive Airport & Hotel Transfers',
  'services.viator.service1': 'Instant Booking & Flexible Cancellation',
  'services.viator.service2': 'Private & Group Atlas Mountains Treks',
  'services.viator.service3': 'Skip-the-Line Kasbah & Palace Access',
  'services.viator.service4': 'Multi-Day Customized Itineraries',
  'services.custom.prompt': 'Prefer a bespoke itinerary designed entirely by us?',
  'services.custom.cta': 'Contact Us Directly →',
  'contact.supportHours': '24/7 Support & Transfers',
  'contact.languages': 'English • Français • العربية • Español',
  'package.eyebrow': 'Featured package',
  'package.title': 'Agafay Desert – Adventure',
  'package.description': 'A full day of desert adventure, an unforgettable sunset and a traditional dinner — with private return transport from Marrakech.',
  'package.price': '≈ $54',
  'package.perPerson': 'per person',
  'package.transport.title': 'Private return transportation',
  'package.transport.body': 'Pickup and return to your Marrakech hotel or riad in a Renault Trafic.',
  'package.quad.title': 'Quad biking',
  'package.quad.body': 'Guided ride through Agafay’s rocky landscapes, with a helmet and safety briefing.',
  'package.camel.title': 'Camel ride',
  'package.camel.body': 'A traditional camel ride with beautiful sunset views.',
  'package.dinner.title': 'Traditional Moroccan dinner',
  'package.dinner.body': 'Moroccan tagine, salad, bread and seasonal dessert.',
  'package.book': 'Book this package',
  'package.whatsappMessage': 'Hello, I’m interested in the Agafay Desert – Adventure package for approximately $54 (50 EUR) per person. Please share availability.',
  'package.image.desert': 'Desert camp in Morocco',
  'package.image.camel': 'Camel in the Moroccan desert',
  'package.image.transport': 'Private transport for a Moroccan trip',
  'package.image.dinner': 'Traditional Moroccan dinner setting',
};

const fr: Record<TranslationKey, string> = {
  'brand.slogan': 'Découvrez le Maroc, vivez la différence.',
  'nav.home': 'Accueil',
  'nav.about': 'À propos',
  'nav.experiences': 'Expériences',
  'nav.services': 'Services',
  'nav.contact': 'Contact',
  'nav.bookNow': 'Réserver',
  'hero.title': 'Découvrez la magie du Maroc',
  'hero.description': 'Vivez le Maroc à travers des circuits privés, des aventures inoubliables et des voyages personnalisés avec Abdelilah.',
  'hero.exploreServices': 'Découvrir nos expériences',
  'intro.title': 'Votre porte d’entrée privée sur le Maroc',
  'intro.body1': 'Basé à Marrakech, EMAD EXCLUSIVE TOURS associe une connaissance approfondie du pays à une hospitalité marocaine sincère pour créer des voyages qui vous ressemblent.',
  'intro.body2': 'Des contreforts de l’Atlas au désert et à la côte atlantique, votre itinéraire s’adapte à vos envies, à votre rythme et à votre confort.',
  'featured.title': 'Services en vedette',
  'featured.subtitle': 'Tout ce qu\'il faut pour un voyage marocain sans souci, au même endroit.',
  'experience.marrakech': 'Visites de Marrakech',
  'experience.atlas': 'Excursions dans l’Atlas',
  'experience.ourika': 'Vallée de l’Ourika',
  'experience.essaouira': 'Excursions à Essaouira',
  'experience.sahara': 'Aventures dans le Sahara',
  'experience.agafay': 'Expériences dans le désert d’Agafay',
  'experience.kasbah': 'Ouarzazate et Aït Ben Haddou',
  'experience.custom': 'Circuits privés sur mesure',
  'experience.custom.description': 'Partagez vos envies et nous créerons un voyage privé au Maroc selon vos centres d’intérêt, votre calendrier et votre style.',
  'desert.title': 'Le désert, à votre rythme',
  'desert.subtitle': 'Balades en quad dans les paysages d’Agafay, couchers de soleil dorés et soirées paisibles : découvrez le désert à votre rythme.',
  'destinations.title': 'Destinations populaires',
  'destinations.subtitle': 'Explorez les plus beaux coins du Maroc.',
  'citiesGallery.eyebrow': 'Les couleurs du Maroc',
  'citiesGallery.title': 'Six villes. Six univers.',
  'citiesGallery.subtitle': 'Des médinas bleues aux portes dorées du Sahara, découvrez la ville qui vous ressemble.',
  'citiesGallery.hint': 'Survolez pour déployer les cartes ; utilisez les flèches pour voir les photos',
  'citiesGallery.count': 'destinations',
  'citiesGallery.previousImage': 'Photo précédente',
  'citiesGallery.nextImage': 'Photo suivante',
  'citiesGallery.marrakech': 'La Ville rouge',
  'citiesGallery.casablanca': 'La Ville blanche',
  'citiesGallery.chefchaouen': 'La Ville bleue',
  'citiesGallery.rabat': 'La Ville verte',
  'citiesGallery.fes': 'La Ville brune',
  'citiesGallery.merzouga': 'Le désert doré',
  'destinations.marrakech.description': 'Découvrez la Ville rouge et ses souks colorés, ses palais historiques et ses places animées. Vivez la magie de la culture et des traditions marocaines.',
  'destinations.atlas.description': 'Évadez-vous dans les magnifiques montagnes de l’Atlas et découvrez les villages berbères traditionnels, des paysages grandioses et des vues spectaculaires.',
  'destinations.agafay.description': 'Découvrez la magie du désert d’Agafay, ses paysages rocheux dorés, ses couchers de soleil inoubliables et ses aventures authentiques aux portes de Marrakech.',
  'destinations.essaouira.description': 'Explorez la charmante ville côtière d’Essaouira, réputée pour sa médina historique, ses fruits de mer frais, ses belles plages et son atmosphère atlantique paisible.',
  'destinations.ouarzazate.description': 'Découvrez la porte du Sahara, ses kasbahs anciennes, ses paysages désertiques et ses célèbres lieux de tournage au cœur de panoramas époustouflants.',
  'destinations.ourika.description': 'Profitez d’une escapade ressourçante dans la vallée de l’Ourika, entre paysages verdoyants, villages de montagne, rivières et belles cascades.',
  'destinations.merzouga.description': 'Vivez l’expérience du Sahara, marchez sur les dunes dorées, partez en randonnée à dos de chameau et passez des nuits magiques sous les étoiles.',
  'destinations.chefchaouen.description': 'Flânez dans la magique Perle bleue du Maroc et découvrez ses ruelles bleues, ses paysages de montagne et sa culture locale authentique.',
  'destinations.oukaimeden.description': 'Découvrez l’une des stations de montagne les plus élevées du Maroc, réputée pour ses paysages enneigés en hiver, ses vues spectaculaires et ses aventures en plein air.',
  'destinations.fes.description': 'Remontez le temps dans l’ancienne ville de Fès et explorez sa médina classée à l’UNESCO, ses médersas historiques, ses tanneries traditionnelles et son riche patrimoine.',
  'destinations.casablanca.description': 'Découvrez la métropole côtière moderne du Maroc, admirez la magnifique mosquée Hassan II, explorez ses quartiers animés et profitez des vues sur l’océan.',
  'destinations.rabat.description': 'Explorez l’élégante capitale du Maroc, ses monuments historiques, ses beaux jardins, la kasbah des Oudayas et son charmant littoral atlantique.',
  'destinations.tangier.description': 'Découvrez la porte entre l’Europe et l’Afrique, là où la Méditerranée rencontre l’Atlantique. Explorez ses rues historiques, ses vues côtières et sa culture vibrante.',
  'destinations.ait-ben-haddou.description': 'Plongez dans le passé cinématographique du Maroc dans ce village fortifié classé à l’UNESCO, célèbre pour son architecture en terre et ses paysages désertiques inoubliables.',
  'destinations.dades-valley.description': 'Explorez la spectaculaire vallée du Dadès, réputée pour ses formations rocheuses impressionnantes, ses routes sinueuses, ses kasbahs traditionnelles et ses paysages naturels.',
  'destinations.activity.medinaTour': 'Visite guidée de la médina',
  'destinations.activity.quadBiking': 'Balade en quad',
  'destinations.activity.hotAirBalloon': 'Vol en montgolfière',
  'destinations.activity.camelRide': 'Balade à dos de chameau',
  'destinations.activity.cookingClass': 'Cours de cuisine',
  'destinations.activity.traditionalHammam': 'Hammam traditionnel',
  'destinations.activity.mountainHiking': 'Randonnée en montagne',
  'destinations.activity.berberVillageVisits': 'Visite de villages berbères',
  'destinations.activity.guidedTrekking': 'Trek accompagné',
  'destinations.activity.traditionalLunch': 'Déjeuner traditionnel',
  'destinations.activity.waterfallExcursions': 'Excursions aux cascades',
  'destinations.activity.photographyTours': 'Circuits photo',
  'destinations.activity.camelRiding': 'Excursion à dos de chameau',
  'destinations.activity.buggyAdventures': 'Aventures en buggy',
  'destinations.activity.desertDinner': 'Dîner dans le désert',
  'destinations.activity.poolDayPass': 'Journée avec accès à la piscine',
  'destinations.activity.sunsetExperience': 'Expérience au coucher du soleil',
  'destinations.activity.medinaWalkingTour': 'Balade dans la médina',
  'destinations.activity.horseRiding': 'Balade à cheval',
  'destinations.activity.surfing': 'Surf',
  'destinations.activity.kitesurfing': 'Kitesurf',
  'destinations.activity.seafoodTasting': 'Dégustation de fruits de mer',
  'destinations.activity.beachActivities': 'Activités à la plage',
  'destinations.activity.kasbahTours': 'Visites de kasbahs',
  'destinations.activity.filmStudioVisits': 'Visite des studios de cinéma',
  'destinations.activity.desertExcursions': 'Excursions dans le désert',
  'destinations.activity.fourByFourAdventures': 'Aventures en 4x4',
  'destinations.activity.culturalTours': 'Visites culturelles',
  'destinations.activity.waterfallHiking': 'Randonnée jusqu’aux cascades',
  'destinations.activity.riversideLunch': 'Déjeuner au bord de la rivière',
  'destinations.activity.mountainTrekking': 'Trek en montagne',
  'destinations.activity.traditionalMarkets': 'Marchés traditionnels',
  'destinations.activity.naturePhotography': 'Photographie de nature',
  'destinations.activity.camelTrekking': 'Trek à dos de chameau',
  'destinations.activity.luxuryDesertCamp': 'Campement de luxe dans le désert',
  'destinations.activity.desertSafari': 'Safari dans le désert en 4x4',
  'destinations.activity.sandboarding': 'Sandboard',
  'destinations.activity.sunsetPhotography': 'Photographie au coucher du soleil',
  'destinations.activity.berberMusic': 'Musique berbère traditionnelle',
  'destinations.activity.blueMedinaTour': 'Visite à pied de la médina bleue',
  'destinations.activity.rifMountainHiking': 'Randonnée dans le Rif',
  'destinations.activity.localFoodTasting': 'Dégustation de spécialités locales',
  'destinations.activity.soukShopping': 'Shopping dans les souks',
  'destinations.activity.natureExcursions': 'Excursions dans la nature',
  'destinations.activity.skiing': 'Ski',
  'destinations.activity.snowboarding': 'Snowboard',
  'destinations.activity.snowActivities': 'Activités dans la neige',
  'destinations.activity.scenicPhotography': 'Photographie de paysages',
  'destinations.activity.mountainExcursions': 'Excursions en montagne',
  'destinations.activity.tanneryVisit': 'Visite des tanneries traditionnelles',
  'destinations.activity.historicalMonuments': 'Monuments historiques',
  'destinations.activity.craftWorkshops': 'Ateliers d’artisanat',
  'destinations.activity.foodTours': 'Circuits gastronomiques',
  'destinations.activity.mosqueTour': 'Visite de la mosquée Hassan II',
  'destinations.activity.citySightseeing': 'Visite de la ville',
  'destinations.activity.cornicheWalk': 'Promenade sur la corniche',
  'destinations.activity.architectureTours': 'Circuits d’architecture',
  'destinations.activity.shopping': 'Expériences shopping',
  'destinations.activity.historicalCityTours': 'Visites historiques de la ville',
  'destinations.activity.udayasKasbahVisit': 'Visite de la kasbah des Oudayas',
  'destinations.activity.hassanTowerVisit': 'Visite de la tour Hassan',
  'destinations.activity.gardenWalks': 'Promenades dans les jardins',
  'destinations.activity.capSpartelExcursion': 'Excursion au cap Spartel',
  'destinations.activity.herculesCavesVisit': 'Visite des grottes d’Hercule',
  'destinations.activity.coastalSightseeing': 'Découverte du littoral',
  'destinations.activity.localFoodExperiences': 'Expériences culinaires locales',
  'destinations.activity.kasbahGuidedTour': 'Visite guidée de la kasbah',
  'destinations.activity.historicalWalkingTour': 'Promenade historique guidée',
  'destinations.activity.filmLocationVisits': 'Visite de lieux de tournage',
  'destinations.activity.architectureDiscovery': 'Découverte de l’architecture traditionnelle',
  'destinations.activity.dadesGorgeExcursion': 'Excursion dans les gorges du Dadès',
  'destinations.activity.scenicRoadTrips': 'Excursions sur des routes panoramiques',
  'destinations.activity.kasbahVisits': 'Visites de kasbahs',
  'destinations.activity.rockPhotography': 'Photographie de formations rocheuses',
  'destinations.activity.berberVillageDiscovery': 'Découverte de villages berbères',
  'why.title': 'Pourquoi nous choisir',
  'why.subtitle': 'Voyagez avec confiance, confort et un local de confiance.',
  'why.personalized.title': 'Voyage personnalisé',
  'why.personalized.body': 'Chaque itinéraire est adapté à vos intérêts, votre rythme et votre budget.',
  'why.comfort.title': 'Transport confortable',
  'why.comfort.body': 'Véhicules modernes climatisés, conduits par des chauffeurs expérimentés anglophones.',
  'why.communication.title': 'Communication facile',
  'why.communication.body': 'Joignable sur WhatsApp en quelques minutes. Des réponses rapides et claires.',
  'why.flexible.title': 'Arrangements flexibles',
  'why.flexible.body': 'Les plans changent. Nous nous adaptons, sans horaires rigides ni frais cachés.',
  'why.discovery.title': 'Découverte marocaine',
  'why.discovery.body': 'Des trésors cachés, une cuisine locale et une culture authentique.',
  'cta.title': 'Prêt à découvrir le Maroc ?',
  'cta.subtitle': 'Planifions ensemble votre voyage parfait. Contactez-nous dès aujourd\'hui.',
  'cta.explore': 'Nos Services',
  'cta.contact': 'Nous contacter',
  'footer.description': 'EMAD EXCLUSIVE TOURS, votre partenaire à Marrakech pour le transport privé et les excursions à travers le Maroc.',
  'footer.navigation': 'Navigation',
  'footer.transportation': 'Transport',
  'footer.contact': 'Contact',
  'footer.rights': 'Tous droits réservés.',
  'footer.tagline': 'Découvrez le Maroc, vivez la différence.',
  'services.tourism.title': 'Tourisme & Excursions',
  'services.tourism.subtitle': 'Découvrez les destinations les plus emblématiques et secrètes du Maroc.',
  'services.gallery.title': 'Découvrez la beauté du Maroc',
  'services.transport.title': 'Transport',
  'services.transport.subtitle': 'Transferts privés vers l’aéroport, les hôtels et entre les villes, avec un chauffeur professionnel et la liberté de voyager à votre rythme.',
  'services.contactWhatsapp': 'Contacter sur WhatsApp',
  'service.private-transportation.title': 'Transport privé',
  'service.private-transportation.body': 'Voyagez confortablement avec un véhicule privé et chauffeur, pour une demi-journée ou une journée complète.',
  'service.airport-transfers.title': 'Transferts aéroport',
  'service.airport-transfers.body': 'Prise en charge et dépose sans stress à l\'aéroport de Marrakech Menara, avec assistance bagages.',
  'service.hotel-transfers.title': 'Transferts vers les hôtels',
  'service.hotel-transfers.body': 'Des transferts privés pratiques entre votre hôtel, l’aéroport et les lieux que vous souhaitez découvrir.',
  'service.morocco-excursions.title': 'Excursions au Maroc',
  'service.morocco-excursions.body': 'Sorties à la journée et aventures de plusieurs jours vers le Sahara, l\'Atlas, Essaouira et plus.',
  'service.private-driver.title': 'Chauffeur privé',
  'service.private-driver.body': 'Un chauffeur professionnel anglophone dédié pendant toute la durée de votre séjour.',
  'service.customized-trips.title': 'Voyages sur mesure',
  'service.customized-trips.body': 'Itinéraires personnalisés selon vos intérêts, votre planning et votre budget.',
  'service.intercity.title': 'Transferts interurbains',
  'service.intercity.body': 'Voyagez confortablement entre les villes du Maroc avec un véhicule privé et un chauffeur professionnel.',
  'service.airport.body': 'Profitez d’un trajet agréable et sans stress grâce à notre service de transfert privé depuis l’aéroport. Nous assurons une prise en charge et une dépose fiables entre l’aéroport Marrakech-Ménara et votre hôtel, riad, appartement ou toute autre destination au Maroc.',
  'service.customized-journeys.body': 'Découvrez le Maroc à votre façon grâce à nos voyages privés sur mesure. Que vous rêviez d’explorer des villes animées ou de découvrir des villages cachés.',
  'contact.title': 'Contactez-nous',
  'contact.subtitle': 'Parlez-nous de votre voyage et nous vous répondrons sur WhatsApp.',
  'contact.fullName': 'Nom complet',
  'contact.email': 'Email',
  'contact.phone': 'Téléphone',
  'contact.service': 'Service',
  'contact.destination': 'Destination',
  'contact.travelDate': 'Date de voyage',
  'contact.travelers': 'Nombre de voyageurs',
  'contact.message': 'Message',
  'contact.send': 'Envoyer via WhatsApp',
  'contact.info': 'Informations de contact',
  'contact.location': 'Marrakech, Maroc',
  'contact.address': 'Adresse',
  'contact.emailLabel': 'Email',
  'contact.whatsappLabel': 'WhatsApp',
  'contact.required': 'Ce champ est requis.',
  'contact.invalidEmail': 'Veuillez saisir un email valide.',
  'contact.invalidPhone': 'Veuillez saisir un numéro valide.',
  'contact.selectService': 'Choisissez un service',
  'contact.selectDestination': 'Choisissez une destination (facultatif)',
  'contact.whatsappNote': 'Votre message s\'ouvrira dans WhatsApp prêt à envoyer. Rien n\'est envoyé automatiquement.',
  'contact.configureWhatsapp': 'WhatsApp n\'est pas encore configuré. Veuillez nous contacter par email.',
  'common.learnMore': 'En savoir plus',
  'whatsapp.floating': 'Discuter sur WhatsApp',
  'whatsapp.configure': 'Configurez un numéro WhatsApp pour activer la discussion.',
  'platforms.badge': 'PARTENAIRES OFFICIELS',
  'platforms.titlePrefix': 'Des Plateformes de Confiance pour Votre Aventure ',
  'platforms.titleHighlight': 'Marocaine',
  'platforms.titleSuffix': '',
  'platforms.description': 'Découvrez nos expériences, lisez les avis des voyageurs et réservez votre prochaine aventure via nos partenaires officiels.',
  'platforms.trust1': 'Avis Vérifiés',
  'platforms.trust2': 'Expériences Authentiques',
  'platforms.trust3': 'Réservations Sécurisées',
  'platforms.tagline': 'Explorez le Maroc en Toute Confiance',
  'platforms.cta': 'Planifier un Voyage Sur Mesure',
  'platforms.tripadvisor.desc': 'Lisez les avis et découvrez des expériences inoubliables.',
  'platforms.tripadvisor.cta': 'Visiter Tripadvisor',
  'platforms.viator.desc': 'Explorez nos excursions et activités privées.',
  'platforms.viator.cta': 'Visiter Viator',
  'services.partner.tagline': 'PORTÉE MONDIALE & CONFIANCE',
  'services.partner.titlePrefix': 'Réservez nos services via',
  'services.partner.titleHighlight': 'Plateformes de Confiance',
  'services.partner.description': 'Nous collaborons avec les principales plateformes de voyage mondiales pour garantir des réservations sécurisées, des avis vérifiés et des expériences inoubliables à travers le Maroc.',
  'services.offered': 'Services Proposés',
  'services.tripadvisor.service1': 'Excursions d\'une journée dans le désert',
  'services.tripadvisor.service2': 'Visites culturelles et historiques guidées',
  'services.tripadvisor.service3': 'Avis de voyageurs vérifiés et badge d\'excellence',
  'services.tripadvisor.service4': 'Transferts exclusifs aéroport et hôtel',
  'services.viator.service1': 'Réservation instantanée et annulation flexible',
  'services.viator.service2': 'Randonnées privées et en groupe dans l\'Atlas',
  'services.viator.service3': 'Accès coupe-file aux kasbahs et palais',
  'services.viator.service4': 'Itinéraires personnalisés sur plusieurs jours',
  'services.custom.prompt': 'Vous préférez un itinéraire sur mesure conçu entièrement par nos soins ?',
  'services.custom.cta': 'Contactez-nous directement →',
  'contact.supportHours': 'Assistance et transferts 24h/24, 7j/7',
  'contact.languages': 'English • Français • العربية • Español',
  'package.eyebrow': 'Offre à découvrir',
  'package.title': 'Désert d’Agafay – Aventure',
  'package.description': 'Une journée d’aventure dans le désert, un coucher de soleil inoubliable et un dîner traditionnel — avec transport privé aller-retour depuis Marrakech.',
  'package.price': '50 €',
  'package.perPerson': 'par personne',
  'package.transport.title': 'Transport privé aller-retour',
  'package.transport.body': 'Prise en charge et retour à votre hôtel ou riad de Marrakech en Renault Trafic.',
  'package.quad.title': 'Balade en quad',
  'package.quad.body': 'Excursion guidée à travers les paysages rocheux d’Agafay, avec casque et briefing de sécurité.',
  'package.camel.title': 'Balade à dos de chameau',
  'package.camel.body': 'Une expérience traditionnelle à dos de chameau avec de beaux panoramas au coucher du soleil.',
  'package.dinner.title': 'Dîner marocain traditionnel',
  'package.dinner.body': 'Tajine marocain, salade, pain et dessert de saison.',
  'package.book': 'Réserver cette offre',
  'package.whatsappMessage': 'Bonjour, je suis intéressé(e) par l’offre Désert d’Agafay – Aventure à 50 € par personne. Pourriez-vous m’indiquer les disponibilités ?',
  'package.image.desert': 'Campement dans le désert marocain',
  'package.image.camel': 'Chameau dans le désert marocain',
  'package.image.transport': 'Transport privé pour un voyage au Maroc',
  'package.image.dinner': 'Table de dîner marocain traditionnel',
};

const ar: Record<TranslationKey, string> = {
  'brand.slogan': 'اكتشف المغرب، وعِش تجربة مختلفة.',
  'nav.home': 'الرئيسية',
  'nav.about': 'من نحن',
  'nav.experiences': 'التجارب',
  'nav.services': 'الخدمات',
  'nav.contact': 'اتصل بنا',
  'nav.bookNow': 'احجز الآن',
  'hero.title': 'اكتشف سحر المغرب',
  'hero.description': 'عِش المغرب من خلال جولات خاصة ومغامرات لا تُنسى ورحلات مصممة خصيصاً لك مع عبد الإله.',
  'hero.exploreServices': 'اكتشف تجاربنا',
  'intro.title': 'بوابتك الخاصة لاكتشاف المغرب',
  'intro.body1': 'من مراكش، تجمع جولات عبد الإله الخاصة بين المعرفة المحلية العميقة وكرم الضيافة المغربية لتصميم رحلة تناسبك.',
  'intro.body2': 'من سفوح الأطلس إلى الصحراء والساحل الأطلسي، نصمم مسارك وفق اهتماماتك ووتيرتك وراحتك.',
  'featured.title': 'الخدمات المميزة',
  'featured.subtitle': 'كل ما تحتاجه لرحلة مغربية سلسة، في مكان واحد.',
  'experience.marrakech': 'جولات مدينة مراكش',
  'experience.atlas': 'رحلات جبال الأطلس',
  'experience.ourika': 'وادي أوريكا',
  'experience.essaouira': 'رحلات إلى الصويرة',
  'experience.sahara': 'مغامرات الصحراء الكبرى',
  'experience.agafay': 'تجارب صحراء أكفاي',
  'experience.kasbah': 'ورزازات وآيت بن حدو',
  'experience.custom': 'جولات خاصة مخصصة',
  'experience.custom.description': 'أخبرنا بما تحب، وسنصمم رحلة خاصة في المغرب تناسب اهتماماتك ووقتك وأسلوب سفرك.',
  'desert.title': 'مغامرات صحراوية على طريقتك',
  'desert.subtitle': 'من جولات الدراجات الرباعية في أكفاي إلى غروب الشمس الذهبي والأمسيات الهادئة، اكتشف الصحراء وفق وتيرتك.',
  'destinations.title': 'الوجهات الشهيرة',
  'destinations.subtitle': 'استكشف أجمل زوايا المغرب.',
  'citiesGallery.eyebrow': 'ألوان المغرب',
  'citiesGallery.title': 'ست مدن، ستة عوالم مختلفة',
  'citiesGallery.subtitle': 'من المدن العتيقة الزرقاء إلى أطراف الصحراء الذهبية، اكتشف المدينة التي تناديك.',
  'citiesGallery.hint': 'مرر المؤشر لنشر البطاقات، واستخدم الأسهم لتصفح الصور',
  'citiesGallery.count': 'وجهات',
  'citiesGallery.previousImage': 'الصورة السابقة',
  'citiesGallery.nextImage': 'الصورة التالية',
  'citiesGallery.marrakech': 'المدينة الحمراء',
  'citiesGallery.casablanca': 'المدينة البيضاء',
  'citiesGallery.chefchaouen': 'المدينة الزرقاء',
  'citiesGallery.rabat': 'المدينة الخضراء',
  'citiesGallery.fes': 'المدينة البنية',
  'citiesGallery.merzouga': 'الصحراء الذهبية',
  'destinations.marrakech.description': 'اكتشف المدينة الحمراء وأسواقها الملونة وقصورها التاريخية وساحاتها النابضة بالحياة. عِش سحر الثقافة والتقاليد المغربية.',
  'destinations.atlas.description': 'اهرب إلى جبال الأطلس الخلابة، واكتشف القرى الأمازيغية التقليدية والمناظر الطبيعية المهيبة والإطلالات الجبلية الساحرة.',
  'destinations.agafay.description': 'استمتع بسحر صحراء أكفاي ومناظرها الصخرية الذهبية وغروب الشمس الذي لا يُنسى ومغامراتها الصحراوية الأصيلة بالقرب من مراكش.',
  'destinations.essaouira.description': 'اكتشف مدينة الصويرة الساحلية الساحرة، المشهورة بمدينتها التاريخية ومأكولاتها البحرية الطازجة وشواطئها الجميلة وأجوائها الأطلسية الهادئة.',
  'destinations.ouarzazate.description': 'اكتشف بوابة الصحراء الكبرى، وتجول بين القصبات العريقة والمناظر الصحراوية ومواقع تصوير الأفلام الشهيرة وسط مشاهد طبيعية خلابة.',
  'destinations.ourika.description': 'استمتع برحلة منعشة في وادي أوريكا، بين المناظر الخضراء والقرى الجبلية والأنهار المتدفقة والشلالات الجميلة.',
  'destinations.merzouga.description': 'عِش تجربة الصحراء الكبرى المذهلة، وتنزه بين الكثبان الرملية الذهبية واركب الجمال واقضِ ليالي ساحرة تحت النجوم.',
  'destinations.chefchaouen.description': 'تجول في جوهرة المغرب الزرقاء الساحرة، واكتشف أزقتها الزرقاء الجميلة والمناظر الجبلية والثقافة المحلية الأصيلة.',
  'destinations.oukaimeden.description': 'اكتشف أحد أعلى المنتجعات الجبلية في المغرب، المشهور بمناظره الشتوية الثلجية وإطلالاته الرائعة ومغامراته الخارجية الممتعة.',
  'destinations.fes.description': 'عد بالزمن إلى مدينة فاس العريقة، واكتشف مدينتها المصنفة لدى اليونسكو ومدارسها التاريخية ومدابغها التقليدية وتراثها المغربي الغني.',
  'destinations.casablanca.description': 'اكتشف العاصمة الساحلية المغربية الحديثة، وتأمل مسجد الحسن الثاني الرائع وتجول في الأحياء النابضة بالحياة واستمتع بإطلالات المحيط.',
  'destinations.rabat.description': 'استكشف عاصمة المغرب الأنيقة ومعالمها التاريخية وحدائقها الجميلة وقصبة الوداية وساحلها الأطلسي الساحر.',
  'destinations.tangier.description': 'اكتشف البوابة بين أوروبا وأفريقيا، حيث يلتقي البحر الأبيض المتوسط بالمحيط الأطلسي. تجول في الشوارع التاريخية واستمتع بالإطلالات الساحلية والثقافة النابضة.',
  'destinations.ait-ben-haddou.description': 'اكتشف ماضي المغرب السينمائي في هذه القرية المحصنة المدرجة لدى اليونسكو، والمشهورة بعمارتها الطينية القديمة ومشاهدها الصحراوية التي لا تُنسى.',
  'destinations.dades-valley.description': 'استكشف وادي دادس المذهل، المشهور بتكويناته الصخرية الدرامية وطرقه الجبلية المتعرجة وقصباته التقليدية ومناظره الطبيعية الخلابة.',
  'destinations.activity.medinaTour': 'جولة إرشادية في المدينة القديمة',
  'destinations.activity.quadBiking': 'ركوب الدراجات الرباعية',
  'destinations.activity.hotAirBalloon': 'رحلة بالمنطاد',
  'destinations.activity.camelRide': 'ركوب الجمل',
  'destinations.activity.cookingClass': 'درس في الطبخ',
  'destinations.activity.traditionalHammam': 'حمام تقليدي',
  'destinations.activity.mountainHiking': 'تنزه في الجبال',
  'destinations.activity.berberVillageVisits': 'زيارة القرى الأمازيغية',
  'destinations.activity.guidedTrekking': 'رحلات مشي بإرشاد',
  'destinations.activity.traditionalLunch': 'غداء تقليدي',
  'destinations.activity.waterfallExcursions': 'رحلات إلى الشلالات',
  'destinations.activity.photographyTours': 'جولات للتصوير',
  'destinations.activity.camelRiding': 'جولة على ظهر الجمل',
  'destinations.activity.buggyAdventures': 'مغامرات بسيارات الباغي',
  'destinations.activity.desertDinner': 'عشاء في الصحراء',
  'destinations.activity.poolDayPass': 'يوم في المسبح',
  'destinations.activity.sunsetExperience': 'تجربة غروب الشمس',
  'destinations.activity.medinaWalkingTour': 'جولة سيرًا على الأقدام في المدينة القديمة',
  'destinations.activity.horseRiding': 'ركوب الخيل',
  'destinations.activity.surfing': 'ركوب الأمواج',
  'destinations.activity.kitesurfing': 'ركوب الأمواج الشراعي',
  'destinations.activity.seafoodTasting': 'تذوق المأكولات البحرية',
  'destinations.activity.beachActivities': 'أنشطة الشاطئ',
  'destinations.activity.kasbahTours': 'جولات القصبات',
  'destinations.activity.filmStudioVisits': 'زيارة استوديوهات الأفلام',
  'destinations.activity.desertExcursions': 'رحلات صحراوية',
  'destinations.activity.fourByFourAdventures': 'مغامرات بسيارات الدفع الرباعي',
  'destinations.activity.culturalTours': 'جولات ثقافية',
  'destinations.activity.waterfallHiking': 'تنزه إلى الشلالات',
  'destinations.activity.riversideLunch': 'غداء على ضفاف النهر',
  'destinations.activity.mountainTrekking': 'رحلات مشي في الجبال',
  'destinations.activity.traditionalMarkets': 'أسواق تقليدية',
  'destinations.activity.naturePhotography': 'تصوير الطبيعة',
  'destinations.activity.camelTrekking': 'رحلة مشي على ظهور الجمال',
  'destinations.activity.luxuryDesertCamp': 'مخيم صحراوي فاخر',
  'destinations.activity.desertSafari': 'رحلة سفاري صحراوية بسيارة دفع رباعي',
  'destinations.activity.sandboarding': 'التزلج على الرمال',
  'destinations.activity.sunsetPhotography': 'التصوير عند غروب الشمس',
  'destinations.activity.berberMusic': 'موسيقى أمازيغية تقليدية',
  'destinations.activity.blueMedinaTour': 'جولة سيرًا في المدينة الزرقاء',
  'destinations.activity.rifMountainHiking': 'تنزه في جبال الريف',
  'destinations.activity.localFoodTasting': 'تذوق الأطعمة المحلية',
  'destinations.activity.soukShopping': 'التسوق في الأسواق',
  'destinations.activity.natureExcursions': 'رحلات في الطبيعة',
  'destinations.activity.skiing': 'التزلج على الثلج',
  'destinations.activity.snowboarding': 'التزلج بلوح الثلج',
  'destinations.activity.snowActivities': 'أنشطة ثلجية',
  'destinations.activity.scenicPhotography': 'تصوير المناظر الطبيعية',
  'destinations.activity.mountainExcursions': 'رحلات جبلية',
  'destinations.activity.tanneryVisit': 'زيارة المدابغ التقليدية',
  'destinations.activity.historicalMonuments': 'معالم تاريخية',
  'destinations.activity.craftWorkshops': 'ورشات للصناعات التقليدية',
  'destinations.activity.foodTours': 'جولات تذوق الطعام',
  'destinations.activity.mosqueTour': 'زيارة مسجد الحسن الثاني',
  'destinations.activity.citySightseeing': 'جولة لاستكشاف المدينة',
  'destinations.activity.cornicheWalk': 'نزهة على الكورنيش',
  'destinations.activity.architectureTours': 'جولات معمارية',
  'destinations.activity.shopping': 'تجارب التسوق',
  'destinations.activity.historicalCityTours': 'جولات تاريخية في المدينة',
  'destinations.activity.udayasKasbahVisit': 'زيارة قصبة الأوداية',
  'destinations.activity.hassanTowerVisit': 'زيارة صومعة حسان',
  'destinations.activity.gardenWalks': 'نزهات في الحدائق',
  'destinations.activity.capSpartelExcursion': 'رحلة إلى رأس سبارطيل',
  'destinations.activity.herculesCavesVisit': 'زيارة مغارات هرقل',
  'destinations.activity.coastalSightseeing': 'جولة لاستكشاف الساحل',
  'destinations.activity.localFoodExperiences': 'تجارب تذوق الأطعمة المحلية',
  'destinations.activity.kasbahGuidedTour': 'جولة إرشادية في القصبة',
  'destinations.activity.historicalWalkingTour': 'جولة تاريخية سيرًا على الأقدام',
  'destinations.activity.filmLocationVisits': 'زيارة مواقع تصوير الأفلام',
  'destinations.activity.architectureDiscovery': 'اكتشاف العمارة التقليدية',
  'destinations.activity.dadesGorgeExcursion': 'رحلة إلى مضايق دادس',
  'destinations.activity.scenicRoadTrips': 'رحلات عبر طرق ذات مناظر خلابة',
  'destinations.activity.kasbahVisits': 'زيارة القصبات',
  'destinations.activity.rockPhotography': 'تصوير التكوينات الصخرية',
  'destinations.activity.berberVillageDiscovery': 'اكتشاف القرى الأمازيغية',
  'why.title': 'لماذا تختارنا',
  'why.subtitle': 'سافر بثقة وراحة مع شخص محلي تثق به.',
  'why.personalized.title': 'سفر مخصص',
  'why.personalized.body': 'كل مسار مصمم حسب اهتماماتك ووتيرتك وميزانيتك — بدون جولات جاهزة.',
  'why.comfort.title': 'نقل مريح',
  'why.comfort.body': 'مركبات حديثة مكيفة بسائقين ذوي خبرة يتحدثون الإنجليزية.',
  'why.communication.title': 'تواصل سهل',
  'why.communication.body': 'متاح على واتساب خلال دقائق. ردود سريعة وودودة في كل مرة.',
  'why.flexible.title': 'ترتيبات مرنة',
  'why.flexible.body': 'الخطط تتغير. نتكيف معك بدون جداول صارمة أو رسوم خفية.',
  'why.discovery.title': 'اكتشاف المغرب',
  'why.discovery.body': 'كنوز خفية ومأكولات محلية وثقافة أصيلة لا يراها معظم المسافرين.',
  'cta.title': 'هل أنت مستعد لاكتشاف المغرب؟',
  'cta.subtitle': 'لنخطط رحلتك المثالية معاً. تواصل معنا اليوم وابدأ رحلتك.',
  'cta.explore': 'استكشف الخدمات',
  'cta.contact': 'تواصل معنا',
  'footer.description': 'جولات عبد الإله الخاصة شريكك في مراكش للنقل الخاص والرحلات المميزة في جميع أنحاء المغرب.',
  'footer.navigation': 'التنقل',
  'footer.transportation': 'النقل',
  'footer.contact': 'اتصل بنا',
  'footer.rights': 'جميع الحقوق محفوظة.',
  'footer.tagline': 'اكتشف المغرب، وعِش تجربة مختلفة.',
  'services.tourism.title': 'السياحة والرحلات',
  'services.tourism.subtitle': 'اكتشف أشهر وأخفى وجهات المغرب.',
  'services.gallery.title': 'اكتشف جمال المغرب',
  'services.transport.title': 'النقل',
  'services.transport.subtitle': 'تنقلات خاصة إلى المطار والفنادق وبين المدن، مع سائق محترف وحرية السفر وفق وتيرتك.',
  'services.contactWhatsapp': 'تواصل عبر واتساب',
  'service.private-transportation.title': 'النقل الخاص',
  'service.private-transportation.body': 'سافر براحة مع مركبة وسائق خاص، لنصف يوم أو يوم كامل في مراكش وما حولها.',
  'service.airport-transfers.title': 'النقل من وإلى المطار',
  'service.airport-transfers.body': 'استقبال وتوصيل بدون توتر من مطار مراكش المنارة، مع المساعدة في الأمتعة.',
  'service.hotel-transfers.title': 'النقل إلى الفنادق',
  'service.hotel-transfers.body': 'تنقلات خاصة ومريحة بين الفندق والمطار والأماكن التي ترغب في زيارتها.',
  'service.morocco-excursions.title': 'رحلات في المغرب',
  'service.morocco-excursions.body': 'رحلات يومية ومغامرات متعددة الأيام إلى الصحراء وأطلس والصويرة والمزيد.',
  'service.private-driver.title': 'سائق خاص',
  'service.private-driver.body': 'سائق محترف يتحدث الإنجليزية في خدمتك طوال فترة إقامتك.',
  'service.customized-trips.title': 'رحلات مخصصة',
  'service.customized-trips.body': 'مسارات مصممة حسب اهتماماتك وجدولك وميزانيتك — رحلتك بطريقتك.',
  'service.intercity.title': 'التنقل بين المدن',
  'service.intercity.body': 'تنقل براحة بين مدن المغرب في سيارة خاصة مع سائق محترف.',
  'service.airport.body': 'استمتع برحلة مريحة وخالية من التوتر مع خدمة النقل الخاصة من المطار. نوفر خدمة استقبال وتوصيل موثوقة بين مطار مراكش المنارة وفندقك أو رياضك أو شقتك أو أي وجهة في المغرب.',
  'service.customized-journeys.body': 'اكتشف المغرب على طريقتك مع رحلاتنا الخاصة المصممة حسب رغبتك. سواء كنت تحلم باستكشاف المدن النابضة بالحياة أو اكتشاف القرى المخفية.',
  'contact.title': 'تواصل معنا',
  'contact.subtitle': 'أخبرنا عن رحلتك وسنرد عليك عبر واتساب.',
  'contact.fullName': 'الاسم الكامل',
  'contact.email': 'البريد الإلكتروني',
  'contact.phone': 'رقم الهاتف',
  'contact.service': 'الخدمة',
  'contact.destination': 'الوجهة',
  'contact.travelDate': 'تاريخ السفر',
  'contact.travelers': 'عدد المسافرين',
  'contact.message': 'الرسالة',
  'contact.send': 'إرسال عبر واتساب',
  'contact.info': 'معلومات التواصل',
  'contact.location': 'مراكش، المغرب',
  'contact.address': 'العنوان',
  'contact.emailLabel': 'البريد الإلكتروني',
  'contact.whatsappLabel': 'واتساب',
  'contact.required': 'هذا الحقل مطلوب.',
  'contact.invalidEmail': 'يرجى إدخال بريد إلكتروني صحيح.',
  'contact.invalidPhone': 'يرجى إدخال رقم هاتف صحيح.',
  'contact.selectService': 'اختر خدمة',
  'contact.selectDestination': 'اختر وجهة (اختياري)',
  'contact.whatsappNote': 'ستفتح رسالتك في واتساب جاهزة للإرسال. لا يتم إرسال أي شيء تلقائياً.',
  'contact.configureWhatsapp': 'واتساب غير مُعدّ بعد. يرجى التواصل معنا عبر البريد الإلكتروني.',
  'common.learnMore': 'اعرف المزيد',
  'whatsapp.floating': 'دردشة على واتساب',
  'whatsapp.configure': 'قم بتهيئة رقم واتساب لتفعيل الدردشة.',
  'platforms.badge': 'شركاء رسميون',
  'platforms.titlePrefix': 'منصات موثوقة لمغامرتك ',
  'platforms.titleHighlight': 'المغربية',
  'platforms.titleSuffix': '',
  'platforms.description': 'اكتشف تجاربنا، اقرأ تقييمات المسافرين واحجز مغامرتك القادمة عبر شركائنا الموثوقين.',
  'platforms.trust1': 'تقييمات موثوقة',
  'platforms.trust2': 'تجارب مسافرين حقيقية',
  'platforms.trust3': 'حجوزات آمنة',
  'platforms.tagline': 'استكشف المغرب بكل ثقة',
  'platforms.cta': 'خطط رحلتك الخاصة',
  'platforms.tripadvisor.desc': 'اقرأ التقييمات واكتشف تجارب لا تُنسى.',
  'platforms.tripadvisor.cta': 'زيارة Tripadvisor',
  'platforms.viator.desc': 'استكشف جولاتنا وأنشطتنا السياحية.',
  'platforms.viator.cta': 'زيارة Viator',
  'services.partner.tagline': 'الوصول العالمي والثقة',
  'services.partner.titlePrefix': 'احجز خدماتنا عبر',
  'services.partner.titleHighlight': 'المنصات الموثوقة',
  'services.partner.description': 'نتشارك مع منصات السفر الرائدة عالمياً لضمان حجز آمن، وتقييمات موثقة، وتجارب لا تُنسى في جميع أنحاء المغرب.',
  'services.offered': 'الخدمات المقدمة',
  'services.tripadvisor.service1': 'رحلات ليوم كامل في الصحراء والواحات',
  'services.tripadvisor.service2': 'جولات ثقافية وتاريخية مع مرشدين سياحيين',
  'services.tripadvisor.service3': 'تقييمات مسافرين موثقة وشارة التميز',
  'services.tripadvisor.service4': 'خدمات الاستقبال والتوصيل الحصرية للمطارات والفنادق',
  'services.viator.service1': 'حجز فوري مع إمكانية إلغاء مرنة',
  'services.viator.service2': 'رحلات جبلية خاصة ومجماعية في جبال الأطلس',
  'services.viator.service3': 'دخول سريع للقصبات والقصور',
  'services.viator.service4': 'برامج سياحية مخصصة لعدة أيام',
  'services.custom.prompt': 'هل تفضل جدول رحلة مصمم خصيصاً لك من طرفنا؟',
  'services.custom.cta': 'اتصل بنا مباشرة ←',
  'contact.supportHours': 'الدعم والنقل على مدار الساعة',
  'contact.languages': 'الإنجليزية • الفرنسية • العربية • الإسبانية',
  'package.eyebrow': 'عرض مميز',
  'package.title': 'مغامرة صحراء أكفاي',
  'package.description': 'يوم مليء بمغامرات الصحراء وغروب لا يُنسى وعشاء تقليدي، مع نقل خاص ذهاباً وإياباً من مراكش.',
  'package.price': '≈ 550 درهم',
  'package.perPerson': 'للشخص الواحد',
  'package.transport.title': 'نقل خاص ذهاباً وإياباً',
  'package.transport.body': 'الاستقبال والتوصيل من وإلى فندقك أو رياضك في مراكش بسيارة Renault Trafic.',
  'package.quad.title': 'ركوب الدراجات الرباعية',
  'package.quad.body': 'جولة برفقة مرشد عبر تضاريس أكفاي الصخرية، مع خوذة وإرشادات السلامة.',
  'package.camel.title': 'ركوب الجمل',
  'package.camel.body': 'تجربة ركوب جمل تقليدية مع إطلالات جميلة عند غروب الشمس.',
  'package.dinner.title': 'عشاء مغربي تقليدي',
  'package.dinner.body': 'طاجين مغربي وسلطة وخبز وحلوى موسمية.',
  'package.book': 'احجز هذه الباقة',
  'package.whatsappMessage': 'مرحباً، أنا مهتم بباقة مغامرة صحراء أكفاي بسعر يقارب 550 درهماً (50 يورو) للشخص. يرجى إخباري بالتوافر.',
  'package.image.desert': 'مخيم في الصحراء المغربية',
  'package.image.camel': 'جمل في الصحراء المغربية',
  'package.image.transport': 'نقل خاص لرحلة في المغرب',
  'package.image.dinner': 'مائدة عشاء مغربي تقليدي',
};

const es: Record<TranslationKey, string> = {
  ...en,
  'brand.slogan': 'Descubre Marruecos, vive algo diferente.',
  'nav.home': 'Inicio',
  'nav.about': 'Quiénes somos',
  'nav.experiences': 'Experiencias',
  'nav.services': 'Servicios',
  'nav.contact': 'Contacto',
  'nav.bookNow': 'Reservar',
  'hero.title': 'Descubre la magia de Marruecos',
  'hero.description': 'Vive Marruecos con excursiones privadas, aventuras inolvidables y viajes a medida con Abdelilah.',
  'hero.exploreServices': 'Descubre nuestras experiencias',
  'intro.title': 'Tu puerta privada a Marruecos',
  'intro.body1': 'Desde Marrakech, EMAD EXCLUSIVE TOURS combina un profundo conocimiento local con la auténtica hospitalidad marroquí para crear viajes personales.',
  'intro.body2': 'Desde las estribaciones del Atlas hasta el desierto y la costa atlántica, adaptamos tu itinerario a tus intereses, ritmo y comodidad.',
  'featured.title': 'Servicios destacados',
  'featured.subtitle': 'Todo lo que necesitas para disfrutar de Marruecos sin preocupaciones, en un solo lugar.',
  'experience.marrakech': 'Visitas por Marrakech',
  'experience.atlas': 'Excursiones a las montañas del Atlas',
  'experience.ourika': 'Valle de Ourika',
  'experience.essaouira': 'Excursiones a Essaouira',
  'experience.sahara': 'Aventuras en el desierto del Sáhara',
  'experience.agafay': 'Experiencias en el desierto de Agafay',
  'experience.kasbah': 'Ouarzazate y Ait Ben Haddou',
  'experience.custom': 'Tours privados a medida',
  'experience.custom.description': 'Cuéntanos qué te inspira y diseñaremos un viaje privado por Marruecos según tus intereses, fechas y estilo.',
  'desert.title': 'Aventuras en el desierto a tu manera',
  'desert.subtitle': 'Desde rutas en quad por Agafay hasta atardeceres dorados y noches tranquilas, descubre el desierto a tu ritmo.',
  'destinations.title': 'Destinos populares',
  'destinations.subtitle': 'Descubre los rincones más bonitos de Marruecos.',
  'citiesGallery.eyebrow': 'Los colores de Marruecos',
  'citiesGallery.title': 'Seis ciudades. Seis mundos.',
  'citiesGallery.subtitle': 'De las medinas azules a las puertas doradas del desierto, descubre la ciudad que te llama.',
  'citiesGallery.hint': 'Desliza para descubrir Marruecos',
  'citiesGallery.count': 'de',
  'citiesGallery.previousImage': 'Imagen anterior',
  'citiesGallery.nextImage': 'Imagen siguiente',
  'citiesGallery.marrakech': 'Marrakech',
  'citiesGallery.casablanca': 'Casablanca',
  'citiesGallery.chefchaouen': 'Chefchaouen',
  'citiesGallery.rabat': 'Rabat',
  'citiesGallery.fes': 'Fez',
  'citiesGallery.merzouga': 'Merzouga',
  'destinations.marrakech.description': 'Piérdete en los zocos, palacios y animadas plazas de la ciudad roja.',
  'destinations.atlas.description': 'Descubre pueblos bereberes, valles y senderos de montaña en el Alto Atlas.',
  'destinations.agafay.description': 'Vive las rutas en quad, los paseos en camello y los atardeceres del desierto de Agafay.',
  'destinations.essaouira.description': 'Disfruta de la brisa atlántica, las murallas históricas y el encanto costero de Essaouira.',
  'destinations.ouarzazate.description': 'Explora antiguas kasbahs y paisajes cinematográficos al sur del Atlas.',
  'destinations.ourika.description': 'Recorre valles verdes, pueblos bereberes y cascadas en las montañas del Atlas.',
  'destinations.merzouga.description': 'Contempla las dunas del Sáhara y vive una noche inolvidable en el desierto.',
  'destinations.chefchaouen.description': 'Pasea por las calles azules de la perla del Rif.',
  'destinations.oukaimeden.description': 'Disfruta del aire de montaña y de las vistas panorámicas del Atlas.',
  'destinations.fes.description': 'Descubre la antigua medina, sus curtidurías y su rica historia.',
  'destinations.casablanca.description': 'Conoce la arquitectura, la costa y la energía moderna de Casablanca.',
  'destinations.rabat.description': 'Explora la capital, sus jardines, monumentos y kasbah junto al río.',
  'destinations.tangier.description': 'Descubre el encuentro entre el Mediterráneo, el Atlántico y las culturas.',
  'destinations.ait-ben-haddou.description': 'Visita el histórico ksar de adobe, declarado Patrimonio de la Humanidad.',
  'destinations.dades-valley.description': 'Recorre gargantas espectaculares, oasis y pueblos tradicionales.',
  'destinations.activity.medinaTour': 'Visita guiada por la medina',
  'destinations.activity.quadBiking': 'Ruta en quad',
  'destinations.activity.hotAirBalloon': 'Vuelo en globo aerostático',
  'destinations.activity.camelRide': 'Paseo en camello',
  'destinations.activity.cookingClass': 'Clase de cocina marroquí',
  'destinations.activity.traditionalHammam': 'Hammam tradicional',
  'destinations.activity.mountainHiking': 'Senderismo de montaña',
  'destinations.activity.berberVillageVisits': 'Visitas a pueblos bereberes',
  'destinations.activity.guidedTrekking': 'Trekking con guía',
  'destinations.activity.traditionalLunch': 'Almuerzo tradicional',
  'destinations.activity.waterfallExcursions': 'Excursiones a cascadas',
  'destinations.activity.photographyTours': 'Rutas fotográficas',
  'destinations.activity.camelRiding': 'Paseo en camello',
  'destinations.activity.buggyAdventures': 'Aventuras en buggy',
  'destinations.activity.desertDinner': 'Cena en el desierto',
  'destinations.activity.poolDayPass': 'Acceso diario a la piscina',
  'destinations.activity.sunsetExperience': 'Experiencia al atardecer',
  'destinations.activity.medinaWalkingTour': 'Paseo guiado por la medina',
  'destinations.activity.horseRiding': 'Paseo a caballo',
  'destinations.activity.surfing': 'Surf',
  'destinations.activity.kitesurfing': 'Kitesurf',
  'destinations.activity.seafoodTasting': 'Degustación de marisco',
  'destinations.activity.beachActivities': 'Actividades en la playa',
  'destinations.activity.kasbahTours': 'Visitas a kasbahs',
  'destinations.activity.filmStudioVisits': 'Visitas a estudios de cine',
  'destinations.activity.desertExcursions': 'Excursiones al desierto',
  'destinations.activity.fourByFourAdventures': 'Aventuras en 4x4',
  'destinations.activity.culturalTours': 'Rutas culturales',
  'destinations.activity.waterfallHiking': 'Senderismo a cascadas',
  'destinations.activity.riversideLunch': 'Almuerzo junto al río',
  'destinations.activity.mountainTrekking': 'Trekking de montaña',
  'destinations.activity.traditionalMarkets': 'Mercados tradicionales',
  'destinations.activity.naturePhotography': 'Fotografía de naturaleza',
  'destinations.activity.camelTrekking': 'Travesía en camello',
  'destinations.activity.luxuryDesertCamp': 'Campamento de lujo en el desierto',
  'destinations.activity.desertSafari': 'Safari por el desierto',
  'destinations.activity.sandboarding': 'Sandboard',
  'destinations.activity.sunsetPhotography': 'Fotografía al atardecer',
  'destinations.activity.berberMusic': 'Música bereber',
  'destinations.activity.blueMedinaTour': 'Visita por la medina azul',
  'destinations.activity.rifMountainHiking': 'Senderismo por las montañas del Rif',
  'destinations.activity.localFoodTasting': 'Degustación de comida local',
  'destinations.activity.soukShopping': 'Compras en el zoco',
  'destinations.activity.natureExcursions': 'Excursiones por la naturaleza',
  'destinations.activity.skiing': 'Esquí',
  'destinations.activity.snowboarding': 'Snowboard',
  'destinations.activity.snowActivities': 'Actividades en la nieve',
  'destinations.activity.scenicPhotography': 'Fotografía de paisajes',
  'destinations.activity.mountainExcursions': 'Excursiones de montaña',
  'destinations.activity.tanneryVisit': 'Visita a una curtiduría',
  'destinations.activity.historicalMonuments': 'Monumentos históricos',
  'destinations.activity.craftWorkshops': 'Talleres de artesanía',
  'destinations.activity.foodTours': 'Rutas gastronómicas',
  'destinations.activity.mosqueTour': 'Visita a la mezquita',
  'destinations.activity.citySightseeing': 'Visita panorámica de la ciudad',
  'destinations.activity.cornicheWalk': 'Paseo por la cornisa',
  'destinations.activity.architectureTours': 'Rutas de arquitectura',
  'destinations.activity.shopping': 'Compras',
  'destinations.activity.historicalCityTours': 'Visitas por la ciudad histórica',
  'destinations.activity.udayasKasbahVisit': 'Visita a la kasbah de los Udayas',
  'destinations.activity.hassanTowerVisit': 'Visita a la Torre Hassan',
  'destinations.activity.gardenWalks': 'Paseos por jardines',
  'destinations.activity.capSpartelExcursion': 'Excursión al cabo Espartel',
  'destinations.activity.herculesCavesVisit': 'Visita a las cuevas de Hércules',
  'destinations.activity.coastalSightseeing': 'Recorrido por la costa',
  'destinations.activity.localFoodExperiences': 'Experiencias gastronómicas locales',
  'destinations.activity.kasbahGuidedTour': 'Visita guiada por la kasbah',
  'destinations.activity.historicalWalkingTour': 'Paseo histórico guiado',
  'destinations.activity.filmLocationVisits': 'Visitas a escenarios de cine',
  'destinations.activity.architectureDiscovery': 'Descubre la arquitectura',
  'destinations.activity.dadesGorgeExcursion': 'Excursión a las gargantas del Dadès',
  'destinations.activity.scenicRoadTrips': 'Rutas panorámicas por carretera',
  'destinations.activity.kasbahVisits': 'Visitas a kasbahs',
  'destinations.activity.rockPhotography': 'Fotografía de paisajes rocosos',
  'destinations.activity.berberVillageDiscovery': 'Descubre pueblos bereberes',
  'why.title': '¿Por qué viajar con nosotros?',
  'why.subtitle': 'Un servicio personal y atento, pensado para que disfrutes cada momento de Marruecos.',
  'why.personalized.title': 'Viajes personalizados',
  'why.personalized.body': 'Cada viaje se adapta a tus intereses, fechas y ritmo.',
  'why.comfort.title': 'Comodidad y seguridad',
  'why.comfort.body': 'Vehículos privados y conductores profesionales para viajar con tranquilidad.',
  'why.communication.title': 'Comunicación sencilla',
  'why.communication.body': 'Estamos disponibles para ayudarte antes y durante tu viaje.',
  'why.flexible.title': 'Planes flexibles',
  'why.flexible.body': 'Disfruta de la libertad de explorar Marruecos a tu manera.',
  'why.discovery.title': 'Descubrimientos auténticos',
  'why.discovery.body': 'Lugares escondidos, sabores locales y cultura auténtica que muchos viajeros no llegan a conocer.',
  'cta.title': '¿Listo para descubrir Marruecos?',
  'cta.subtitle': 'Planifiquemos juntos tu viaje ideal. Escríbenos hoy y empieza la aventura.',
  'cta.explore': 'Descubrir servicios',
  'cta.contact': 'Contactar',
  'footer.description': 'EMAD EXCLUSIVE TOURS es tu aliado en Marrakech para traslados privados y excursiones inolvidables por Marruecos.',
  'footer.navigation': 'Navegación',
  'footer.transportation': 'Transporte',
  'footer.contact': 'Contacto',
  'footer.rights': 'Todos los derechos reservados.',
  'footer.tagline': 'Descubre Marruecos, vive algo diferente.',
  'services.tourism.title': 'Turismo y excursiones',
  'services.tourism.subtitle': 'Descubre los destinos más conocidos y los rincones escondidos de Marruecos.',
  'services.gallery.title': 'Descubre la belleza de Marruecos',
  'services.transport.title': 'Transporte',
  'services.transport.subtitle': 'Traslados privados al aeropuerto, hoteles y entre ciudades, con conductor profesional y libertad para viajar a tu ritmo.',
  'services.contactWhatsapp': 'Contactar por WhatsApp',
  'service.private-transportation.title': 'Transporte privado',
  'service.private-transportation.body': 'Viaja cómodamente con vehículo y conductor privados, durante medio día o un día completo en Marrakech y sus alrededores.',
  'service.airport-transfers.title': 'Traslados al aeropuerto',
  'service.airport-transfers.body': 'Recogidas y traslados sin estrés desde el aeropuerto de Marrakech-Menara, con ayuda para el equipaje.',
  'service.hotel-transfers.title': 'Traslados al hotel',
  'service.hotel-transfers.body': 'Traslados privados y cómodos entre tu hotel, el aeropuerto y los lugares que quieras visitar.',
  'service.morocco-excursions.title': 'Excursiones por Marruecos',
  'service.morocco-excursions.body': 'Excursiones de un día y aventuras de varios días al desierto, el Atlas, Essaouira y mucho más.',
  'service.private-driver.title': 'Conductor privado',
  'service.private-driver.body': 'Un conductor profesional que habla inglés estará a tu disposición durante toda tu estancia.',
  'service.customized-trips.title': 'Viajes a medida',
  'service.customized-trips.body': 'Itinerarios diseñados según tus intereses, fechas y presupuesto: viaja a tu manera.',
  'service.intercity.title': 'Traslados entre ciudades',
  'service.intercity.body': 'Viaja cómodamente entre ciudades marroquíes en un vehículo privado con conductor profesional.',
  'service.airport.body': 'Disfruta de un traslado privado cómodo y sin estrés desde el aeropuerto. Ofrecemos un servicio fiable entre el aeropuerto de Marrakech-Menara y tu hotel, riad, apartamento o cualquier destino en Marruecos.',
  'service.customized-journeys.body': 'Descubre Marruecos a tu manera con viajes privados diseñados para ti, desde ciudades llenas de vida hasta pueblos escondidos.',
  'contact.title': 'Ponte en contacto',
  'contact.subtitle': 'Cuéntanos sobre tu viaje y te responderemos por WhatsApp.',
  'contact.fullName': 'Nombre completo',
  'contact.email': 'Correo electrónico',
  'contact.phone': 'Teléfono',
  'contact.service': 'Servicio',
  'contact.destination': 'Destino',
  'contact.travelDate': 'Fecha del viaje',
  'contact.travelers': 'Número de viajeros',
  'contact.message': 'Mensaje',
  'contact.send': 'Enviar por WhatsApp',
  'contact.info': 'Información de contacto',
  'contact.location': 'Marrakech, Marruecos',
  'contact.address': 'Dirección',
  'contact.emailLabel': 'Correo electrónico',
  'contact.whatsappLabel': 'WhatsApp',
  'contact.required': 'Este campo es obligatorio.',
  'contact.invalidEmail': 'Introduce una dirección de correo válida.',
  'contact.invalidPhone': 'Introduce un número de teléfono válido.',
  'contact.selectService': 'Selecciona un servicio',
  'contact.selectDestination': 'Selecciona un destino (opcional)',
  'contact.whatsappNote': 'Tu mensaje se abrirá en WhatsApp, listo para enviar. No se enviará automáticamente.',
  'contact.configureWhatsapp': 'WhatsApp aún no está configurado. Ponte en contacto con nosotros por correo electrónico.',
  'common.learnMore': 'Más información',
  'whatsapp.floating': 'Chatear por WhatsApp',
  'whatsapp.configure': 'Configura un número de WhatsApp para activar el chat.',
  'platforms.badge': 'Socios oficiales',
  'platforms.titlePrefix': 'Plataformas de confianza para tu aventura ',
  'platforms.titleHighlight': 'marroquí',
  'platforms.titleSuffix': '',
  'platforms.description': 'Descubre nuestras experiencias, lee opiniones de viajeros y reserva tu próxima aventura con nuestros socios de confianza.',
  'platforms.trust1': 'Opiniones verificadas',
  'platforms.trust2': 'Experiencias reales de viajeros',
  'platforms.trust3': 'Reservas seguras',
  'platforms.tagline': 'Explora Marruecos con confianza',
  'platforms.cta': 'Planifica tu viaje a medida',
  'platforms.tripadvisor.desc': 'Lee opiniones y descubre experiencias inolvidables.',
  'platforms.tripadvisor.cta': 'Visitar Tripadvisor',
  'platforms.viator.desc': 'Descubre nuestros tours y actividades.',
  'platforms.viator.cta': 'Visitar Viator',
  'services.partner.tagline': 'ALCANCE GLOBAL Y CONFIANZA',
  'services.partner.titlePrefix': 'Reserva nuestros servicios en',
  'services.partner.titleHighlight': 'plataformas de confianza',
  'services.partner.description': 'Colaboramos con las principales plataformas de viajes para ofrecer reservas seguras, opiniones verificadas y experiencias inolvidables por Marruecos.',
  'services.offered': 'Servicios ofrecidos',
  'services.tripadvisor.service1': 'Excursiones de día completo al desierto y los oasis',
  'services.tripadvisor.service2': 'Visitas culturales e históricas con guía',
  'services.tripadvisor.service3': 'Opiniones verificadas y distintivo de excelencia',
  'services.tripadvisor.service4': 'Traslados exclusivos al aeropuerto y al hotel',
  'services.viator.service1': 'Reserva inmediata y cancelación flexible',
  'services.viator.service2': 'Rutas privadas y en grupo por el Atlas',
  'services.viator.service3': 'Acceso preferente a kasbahs y palacios',
  'services.viator.service4': 'Itinerarios personalizados de varios días',
  'services.custom.prompt': '¿Prefieres un itinerario diseñado completamente a tu medida?',
  'services.custom.cta': 'Contacta directamente con nosotros →',
  'contact.supportHours': 'Asistencia y traslados 24/7',
  'contact.languages': 'English • Français • العربية • Español',
  'package.eyebrow': 'Paquete destacado',
  'package.title': 'Desierto de Agafay – Aventura',
  'package.description': 'Un día completo de aventura en el desierto, una puesta de sol inolvidable y una cena tradicional, con transporte privado de ida y vuelta desde Marrakech.',
  'package.price': '50 €',
  'package.perPerson': 'por persona',
  'package.transport.title': 'Transporte privado de ida y vuelta',
  'package.transport.body': 'Recogida y regreso a tu hotel o riad de Marrakech en una Renault Trafic.',
  'package.quad.title': 'Ruta en quad',
  'package.quad.body': 'Ruta guiada por los paisajes rocosos de Agafay, con casco e instrucciones de seguridad.',
  'package.camel.title': 'Paseo en camello',
  'package.camel.body': 'Una experiencia tradicional en camello con bonitas vistas al atardecer.',
  'package.dinner.title': 'Cena marroquí tradicional',
  'package.dinner.body': 'Tajín marroquí, ensalada, pan y postre de temporada.',
  'package.book': 'Reservar este paquete',
  'package.whatsappMessage': 'Hola, me interesa el paquete Desierto de Agafay – Aventura por 50 € por persona. ¿Podrían indicarme la disponibilidad?',
  'package.image.desert': 'Campamento en el desierto de Marruecos',
  'package.image.camel': 'Camello en el desierto marroquí',
  'package.image.transport': 'Transporte privado para un viaje por Marruecos',
  'package.image.dinner': 'Mesa preparada para una cena marroquí tradicional',
};

export const translations: Record<Language, Record<TranslationKey, string>> = { en, fr, ar, es };

export const languageNames: Record<Language, { label: string; flag: string }> = {
  en: { label: 'English', flag: 'EN' },
  fr: { label: 'Français', flag: 'FR' },
  ar: { label: 'العربية', flag: 'AR' },
  es: { label: 'Español', flag: 'ES' },
};



