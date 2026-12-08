/**
 * Hearthaven Structured Application Data
 * Clean, centralized content registry for properties, advisors, metrics, and FAQs.
 */

window.HEARTHAVEN_DATA = {
  stats: [
    { value: 20, suffix: '+', label: 'Years in Real Estate' },
    { value: 8200, suffix: '+', label: 'Homes Sold & Rented' },
    { value: 7800, suffix: '+', label: 'Happy Families Served' },
    { value: 1200, suffix: '+', label: 'Verified Active Listings' }
  ],

  heroTags: ['Villa', 'Modern', 'Wooden', 'Luxury'],

  categories: ['All Properties', 'Villa', 'Apartment', 'House', 'Townhouse', 'Penthouse'],

  locations: ['All Locations', 'Malibu, CA', 'Seattle, WA', 'Austin, TX', 'Miami, FL', 'Aspen, CO', 'Los Angeles, CA'],

  budgets: [
    { id: 'all', label: 'Any Budget', min: 0, max: Infinity },
    { id: 'under-700k', label: 'Under $700,000', min: 0, max: 700000 },
    { id: '700k-1m', label: '$700,000 to $1,000,000', min: 700000, max: 1000000 },
    { id: '1m-plus', label: '$1,000,000+', min: 1000000, max: Infinity }
  ],

  properties: [
    {
      id: 'sunset-ridge-villa',
      title: 'Sunset Ridge Villa',
      category: 'Villa',
      listingType: 'Buy',
      price: 920000,
      priceFormatted: '$920,000',
      rentFormatted: '$4,850/mo',
      location: 'Malibu, CA',
      beds: 4,
      baths: 3,
      sqft: '3,420 sq ft',
      yearBuilt: 2024,
      image: 'assets/images/prop-sunset-ridge.jpg',
      alt: 'Sunset Ridge Villa featuring cantilevered white concrete decks, warm cedar ceilings, and a reflection lap pool',
      summary: 'A cantilevered coastal retreat with floor-to-ceiling glass, warm timber soffits, and an infinity pool facing the Pacific.',
      highlights: ['Heated infinity lap pool', 'Smart climate & solar array', 'Private ocean-view terrace', 'Chef kitchen with stone island'],
      preset3d: 'villa'
    },
    {
      id: 'emerald-heights-condo',
      title: 'Emerald Heights Condo',
      category: 'Apartment',
      listingType: 'Buy',
      price: 640000,
      priceFormatted: '$640,000',
      rentFormatted: '$3,400/mo',
      location: 'Seattle, WA',
      beds: 3,
      baths: 2,
      sqft: '2,180 sq ft',
      yearBuilt: 2025,
      image: 'assets/images/prop-emerald-heights.jpg',
      alt: 'Emerald Heights modern multi-level white stucco condo with glass balconies and turquoise courtyard pool',
      summary: 'Sunlit multi-level corner residence pairing clean architectural volumes with wrap-around terraces and private courtyard pool access.',
      highlights: ['Wrap-around glass terraces', 'Two EV-ready underground stalls', 'Triple-glazed acoustic windows', 'Rooftop garden lounge'],
      preset3d: 'condo'
    },
    {
      id: 'linden-residence',
      title: 'Linden Residence',
      category: 'House',
      listingType: 'Buy',
      price: 785000,
      priceFormatted: '$785,000',
      rentFormatted: '$4,100/mo',
      location: 'Austin, TX',
      beds: 4,
      baths: 3,
      sqft: '2,960 sq ft',
      yearBuilt: 2024,
      image: 'assets/images/prop-linden.jpg',
      alt: 'Linden Residence exterior combining matte dark steel cladding and vertical warm oak timber fencing at dusk',
      summary: 'Architectural contrast of matte charcoal cladding and vertical oak slats, designed around a sheltered courtyard entry.',
      highlights: ['Custom vertical oak screening', 'Indoor-outdoor dining loggia', 'Dedicated ground-floor studio', 'Drought-tolerant landscaping'],
      preset3d: 'residence'
    },
    {
      id: 'pebble-island-estate',
      title: 'Pebble Island Estate',
      category: 'Villa',
      listingType: 'Rent',
      price: 1450000,
      priceFormatted: '$1,450,000',
      rentFormatted: '$6,900/mo',
      location: 'Miami, FL',
      beds: 5,
      baths: 4,
      sqft: '4,580 sq ft',
      yearBuilt: 2025,
      image: 'assets/images/prop-pebble-island.jpg',
      alt: 'Pebble Island white pavilion estate with black-framed sliding glass doors opening directly to a sunlit pool terrace',
      summary: 'Single-level pavilion living with retractable glass walls that merge the living room directly into the tropical pool deck.',
      highlights: ['Retractable hurricane-rated glass', 'Private boat dock access', 'Outdoor limestone kitchen', 'Guest casita with separate entry'],
      preset3d: 'estate'
    },
    {
      id: 'maple-grove-residence',
      title: 'Maple Grove Residence',
      category: 'Townhouse',
      listingType: 'Buy',
      price: 890000,
      priceFormatted: '$890,000',
      rentFormatted: '$4,500/mo',
      location: 'Aspen, CO',
      beds: 4,
      baths: 3,
      sqft: '3,120 sq ft',
      yearBuilt: 2023,
      image: 'assets/images/prop-maple-grove.jpg',
      alt: 'Maple Grove two-story timber and concrete twilight residence featuring a glowing double-height slatted foyer',
      summary: 'Double-height timber-screened entry and radiant-heated stone floors crafted for year-round alpine comfort and light.',
      highlights: ['Hydronic radiant heated floors', 'Double-height cedar foyer', 'Wood-burning architectural hearth', 'Walkable to trailhead & transit'],
      preset3d: 'townhouse'
    },
    {
      id: 'skyline-villa',
      title: 'Skyline Villa',
      category: 'Penthouse',
      listingType: 'Rent',
      price: 1180000,
      priceFormatted: '$1,180,000',
      rentFormatted: '$5,800/mo',
      location: 'Los Angeles, CA',
      beds: 4,
      baths: 4,
      sqft: '3,840 sq ft',
      yearBuilt: 2025,
      image: 'assets/images/prop-skyline.jpg',
      alt: 'Skyline Villa bold cantilevered black and natural cedar residence framed by mature eucalyptus trees at dusk',
      summary: 'Elevated architectural volume framed by mature trees, offering private stepped gardens and panoramic hillside dusk views.',
      highlights: ['Cantilevered master suite', 'Private landscaped entry steps', 'Integrated architectural lighting', 'Acoustic home screening room'],
      preset3d: 'penthouse'
    }
  ],

  experts: [
    {
      id: 'marcus-vance',
      name: 'Marcus Vance',
      role: 'Senior Advisor',
      experience: '14 Years Experience',
      headline: 'Strategic Property Solutions For Smart Investments',
      bio: 'Advising families and private investors on high-growth architectural residences with clear valuation modeling.',
      email: 'marcus@hearthaven.example',
      phone: '+1 (555) 234-8910',
      dealsClosed: '340+ Homes Closed',
      image: 'assets/images/expert-marcus.jpg',
      alt: 'Portrait of Marcus Vance, Senior Real Estate Advisor at Hearthaven'
    },
    {
      id: 'elena-rostova',
      name: 'Elena Rostova',
      role: 'Luxury Specialist',
      experience: '11 Years Experience',
      headline: 'Curated Coastal & Modern Estates Tailored To Your Life',
      bio: 'Specializing in bespoke contemporary villas and off-market coastal residences across Southern California and Miami.',
      email: 'elena@hearthaven.example',
      phone: '+1 (555) 234-8911',
      dealsClosed: '265+ Homes Closed',
      image: 'assets/images/expert-elena.jpg',
      alt: 'Portrait of Elena Rostova, Luxury Real Estate Specialist at Hearthaven'
    },
    {
      id: 'david-chen',
      name: 'David Chen',
      role: 'Investment Lead',
      experience: '12 Years Experience',
      headline: 'Data-Backed Guidance For Long-Term Portfolio Growth',
      bio: 'Helping buyers compare neighborhood appreciation trends, rental yields, and inspection diligence before making an offer.',
      email: 'david@hearthaven.example',
      phone: '+1 (555) 234-8912',
      dealsClosed: '290+ Deals Advised',
      image: 'assets/images/expert-david.jpg',
      alt: 'Portrait of David Chen, Real Estate Investment Lead at Hearthaven'
    },
    {
      id: 'aria-patel',
      name: 'Aria Patel',
      role: 'Residential Broker',
      experience: '9 Years Experience',
      headline: 'Smooth Relocation & First-Time Home Buying Support',
      bio: 'Known for transparent timelines, calm negotiation, and matching growing families with quiet walkable neighborhoods.',
      email: 'aria@hearthaven.example',
      phone: '+1 (555) 234-8913',
      dealsClosed: '210+ Families Helped',
      image: 'assets/images/expert-aria.jpg',
      alt: 'Portrait of Aria Patel, Residential Broker at Hearthaven'
    }
  ],

  faqCategories: ['All', 'Buying', 'Selling', 'Renting'],

  faqs: [
    {
      id: 1,
      category: 'Buying',
      icon: 'key',
      question: 'What is the process for buying a home through Hearthaven?',
      answer: 'We start with a 20-minute brief on your budget and neighborhood priorities, curate verified listings including off-market homes, arrange private or 3D virtual tours, and manage inspection, appraisal, and closing paperwork end to end.'
    },
    {
      id: 2,
      category: 'Buying',
      icon: 'calendar',
      question: 'Can I schedule a private or 3D tour before visiting in person?',
      answer: 'Yes. Every featured listing includes an interactive 3D architectural model on this site, and your advisor can host a live walkthrough video tour before you travel for an in-person inspection.'
    },
    {
      id: 3,
      category: 'Buying',
      icon: 'shield',
      question: 'How do you verify the condition and legal title of each property?',
      answer: 'Before a property appears in our catalog, our advisory team reviews deed ownership, recent structural and roof inspections, HOA records, and local zoning compliance so there are no surprises at closing.'
    },
    {
      id: 4,
      category: 'Selling',
      icon: 'chart',
      question: 'How does Hearthaven determine the right listing price for my home?',
      answer: 'We combine recent comparable architectural sales within a one-mile radius, active buyer demand in your price bracket, and a room-by-room presentation audit to recommend a pricing strategy backed by market data.'
    },
    {
      id: 5,
      category: 'Selling',
      icon: 'camera',
      question: 'Do you handle architectural photography and staging for sellers?',
      answer: 'Yes. Our listing package includes twilight architectural photography, floorplan measurements, 3D massing previews, and targeted buyer outreach to our pre-approved client network.'
    },
    {
      id: 6,
      category: 'Renting',
      icon: 'clock',
      question: 'What lease terms are available for Hearthaven rental residences?',
      answer: 'Most furnished and unfurnished residences offer 12-month standard leases, with select villas available for 6-month executive relocations. Deposit terms and utility inclusions are listed transparently upfront.'
    },
    {
      id: 7,
      category: 'Buying',
      icon: 'bank',
      question: 'Can your advisors connect me with mortgage lenders and pre-approval?',
      answer: 'We work with independent local and national lenders so you can compare fixed and adjustable rates side by side and secure a verified pre-approval letter in 48 hours.'
    },
    {
      id: 8,
      category: 'Selling',
      icon: 'file',
      question: 'How long does it typically take to close once an offer is accepted?',
      answer: 'Cash closings typically complete in 14 to 21 days, while financed purchases average 30 to 35 days. You receive a shared milestone checklist tracking every inspection, contingency, and signing date.'
    },
    {
      id: 9,
      category: 'Renting',
      icon: 'home',
      question: 'Are pets and home-office modifications allowed in rental properties?',
      answer: 'Pet policies and light customization permissions vary by homeowner and are clearly stated on each property sheet before you apply, avoiding wasted application fees.'
    }
  ]
};
