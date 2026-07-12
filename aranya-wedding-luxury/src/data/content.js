/**
 * NOTE ON IMAGERY
 * ----------------
 * Every image below points to Lorem Picsum (https://picsum.photos), a free
 * placeholder service, so the project renders immediately without any
 * network credentials or asset uploads. Picsum images are NOT wedding
 * photography — before shipping, replace every `img` value with your own
 * licensed, high-resolution wedding photography (same aspect ratios noted
 * in each component). Seeds are kept stable so placeholders stay
 * consistent across reloads.
 */

const ph = (seed, w = 1600, h = 2000) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Stories', href: '#stories' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES = [
  {
    id: 'wedding-photography',
    title: 'Wedding Photography',
    desc: 'Full-day editorial coverage that reads like a film still — candid, unposed, unforgettable.',
    img: ph('aranya-service-1', 1200, 1500),
  },
  {
    id: 'wedding-cinematography',
    title: 'Wedding Cinematography',
    desc: 'Feature-length and highlight films shot on cinema glass, cut like a theatrical trailer.',
    img: ph('aranya-service-2', 1200, 1500),
  },
  {
    id: 'pre-wedding',
    title: 'Pre-Wedding Shoots',
    desc: 'A story before the story — location-led sessions designed around how you actually love each other.',
    img: ph('aranya-service-3', 1200, 1500),
  },
  {
    id: 'destination-weddings',
    title: 'Destination Weddings',
    desc: 'From Udaipur palaces to Tuscan villas — our team travels the world with you.',
    img: ph('aranya-service-4', 1200, 1500),
  },
  {
    id: 'bridal-photography',
    title: 'Bridal Photography',
    desc: 'Solo bridal portraits that honour the detail in every stitch, stone and hour of preparation.',
    img: ph('aranya-service-5', 1200, 1500),
  },
  {
    id: 'engagement-photography',
    title: 'Engagement Photography',
    desc: 'The first chapter — intimate, light-filled sessions for the newly promised.',
    img: ph('aranya-service-6', 1200, 1500),
  },
  {
    id: 'luxury-albums',
    title: 'Luxury Albums',
    desc: 'Hand-bound, archival albums in Italian leather — heirlooms, not printouts.',
    img: ph('aranya-service-7', 1200, 1500),
  },
  {
    id: 'drone-photography',
    title: 'Drone Photography',
    desc: 'Aerial cinematography that captures the scale of a royal venue in a single sweep.',
    img: ph('aranya-service-8', 1200, 1500),
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Royal Weddings',
  'Destination Weddings',
  'Traditional Weddings',
  'Pre-Wedding',
  'Couple Portraits',
];

export const GALLERY_IMAGES = [
  { id: 1, category: 'Royal Weddings', img: ph('aranya-gal-1', 1200, 1500), caption: 'Udaipur City Palace' },
  { id: 2, category: 'Destination Weddings', img: ph('aranya-gal-2', 1200, 900), caption: 'Lake Como, Italy' },
  { id: 3, category: 'Traditional Weddings', img: ph('aranya-gal-3', 1200, 1500), caption: 'Varanasi Rituals' },
  { id: 4, category: 'Pre-Wedding', img: ph('aranya-gal-4', 1200, 1500), caption: 'Munnar Hills' },
  { id: 5, category: 'Couple Portraits', img: ph('aranya-gal-5', 1200, 900), caption: 'Golden Hour, Jaipur' },
  { id: 6, category: 'Royal Weddings', img: ph('aranya-gal-6', 1200, 1500), caption: 'Mehrangarh Fort' },
  { id: 7, category: 'Destination Weddings', img: ph('aranya-gal-7', 1200, 1500), caption: 'Santorini Cliffs' },
  { id: 8, category: 'Traditional Weddings', img: ph('aranya-gal-8', 1200, 900), caption: 'Kerala Sadhya' },
  { id: 9, category: 'Couple Portraits', img: ph('aranya-gal-9', 1200, 1500), caption: 'Backwater Boathouse' },
  { id: 10, category: 'Pre-Wedding', img: ph('aranya-gal-10', 1200, 1500), caption: 'Rann of Kutch' },
  { id: 11, category: 'Royal Weddings', img: ph('aranya-gal-11', 1200, 900), caption: 'Jaipur Amber Fort' },
  { id: 12, category: 'Destination Weddings', img: ph('aranya-gal-12', 1200, 1500), caption: 'Bali Cliffside' },
];

export const STORIES = [
  {
    id: 'anika-veer',
    names: 'Anika & Veer',
    location: 'Umaid Bhawan Palace, Jodhpur',
    story:
      'Three days of royal ceremony inside marble courtyards, ending with a rooftop pheras beneath a desert sky lit gold by a thousand diyas.',
    img: ph('aranya-story-1', 1400, 1750),
  },
  {
    id: 'meera-arjun',
    names: 'Meera & Arjun',
    location: 'Amalfi Coast, Italy',
    story:
      'A cross-continental celebration where a Tamil kutcheri met an Italian sunset, and two families became one over five days of feasting.',
    img: ph('aranya-story-2', 1400, 1750),
  },
  {
    id: 'diya-kabir',
    names: 'Diya & Kabir',
    location: 'Backwaters, Alleppey',
    story:
      'A quiet houseboat wedding at dawn, oil lamps on the water, and a single unbroken take of the couple\u2019s first look that still makes our editors cry.',
    img: ph('aranya-story-3', 1400, 1750),
  },
];

export const REVIEWS = [
  {
    id: 1,
    names: 'Ritika & Sameer',
    location: 'Udaipur, Rajasthan',
    review:
      'Every frame felt like it was lifted from a film we didn\u2019t know we were the leads in. Our families still watch the highlight reel monthly.',
    img: ph('aranya-review-1', 400, 400),
  },
  {
    id: 2,
    names: 'Naina & Rohan',
    location: 'Lake Como, Italy',
    review:
      'They understood the assignment before we finished explaining it. Discreet during the ceremony, completely invisible until the album arrived.',
    img: ph('aranya-review-2', 400, 400),
  },
  {
    id: 3,
    names: 'Ishaan & Priya',
    location: 'Goa, India',
    review:
      'The drone footage of our beach mandap alone was worth the entire investment. Everything else was simply beyond expectation.',
    img: ph('aranya-review-3', 400, 400),
  },
  {
    id: 4,
    names: 'Aadhya & Kunal',
    location: 'Jodhpur, Rajasthan',
    review:
      'Our album sits on the coffee table and every guest who visits ends up flipping through it for an hour. That says everything.',
    img: ph('aranya-review-4', 400, 400),
  },
];

export const FAQS = [
  {
    q: 'How early should we book?',
    a: 'For peak season (October to February) and destination weddings, we recommend securing your date 9\u201312 months in advance. We take a limited number of weddings each season to protect the quality of every edit.',
  },
  {
    q: 'Do you travel for destination weddings?',
    a: 'Yes — our team has shot weddings across Rajasthan, Kerala, Italy, Bali and Santorini. Travel, accommodation and a dedicated destination coordinator are built into every out-of-city package.',
  },
  {
    q: 'What packages do you offer?',
    a: 'Three tiers — Classic, Premium and the Royal Wedding Experience — each covering a different depth of days, films and deliverables. See the Packages section below for a full comparison.',
  },
  {
    q: 'How many photographers come?',
    a: 'Coverage scales with the size of your celebration, typically two to five photographers and cinematographers plus a drone operator for larger or multi-day events.',
  },
  {
    q: 'Do you provide albums?',
    a: 'Every package above Classic includes a hand-bound, archival leather album, designed by our in-house editorial team and produced in Italy.',
  },
  {
    q: 'When will we receive photos?',
    a: 'A curated preview gallery arrives within 7 days. Full galleries and films are delivered within 8\u201310 weeks, sooner for single-day celebrations.',
  },
];

export const PACKAGES = [
  {
    id: 'classic',
    name: 'Classic Wedding',
    tagline: 'One day, fully documented',
    price: 'From \u20B92,50,000',
    features: [
      '1 day of coverage',
      '2 photographers',
      '400+ edited images',
      '3-minute highlight film',
      'Online private gallery',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Wedding',
    tagline: 'The complete celebration',
    price: 'From \u20B96,50,000',
    featured: true,
    features: [
      'Up to 3 days of coverage',
      '4 photographers + 1 cinematographer',
      '1200+ edited images',
      '8-minute cinematic film',
      'Drone coverage included',
      'Hand-bound 30-page album',
    ],
  },
  {
    id: 'royal',
    name: 'Royal Wedding Experience',
    tagline: 'For palaces and destinations',
    price: 'Bespoke, on request',
    features: [
      '5+ days, multi-location',
      'Full creative team + 2 drone operators',
      'Unlimited edited images',
      'Feature-length documentary film',
      'Same-day teaser edit',
      '2 heirloom leather albums',
      'Dedicated destination coordinator',
    ],
  },
];

export const INSTAGRAM_IMAGES = Array.from({ length: 8 }, (_, i) => ph(`aranya-insta-${i + 1}`, 600, 600));
