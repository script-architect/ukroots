export const siteInfo = {
  brand: "UKROOTS",
  logoPath: "/images/logo/ukroots-logo.webp",
  whiteLogoPath: "/images/logo/ukroots-logo-white.webp",
  whiteLogoFallback: "/images/logo/ukroots-logo-white.png",
  locationTitle: "Ukroots Eco-Resort, Motidhar, Kaflani",
  locationText: "Mussoorie, Dehradun Uttarakhand, India",
  phoneNumber: "+91- 865-0429-333",
  phoneHref: "tel:+918650429333",
  emailAddress: "ukrootsbooking@gmail.com",
  whatsappUrl: "https://wa.me/918650429333",
  bookNowHref: "https://wa.me/918650429333",
  bookNowLabel: "Book Now",
};

export const navigationItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Treatments",
    href: "/treatments",
    type: "mega",
    columns: [
      {
        title: "Yoga",
        href: "/treatment/yoga",
        items: [
          { label: "Hatha Yoga", href: "/hatha-yoga" },
          { label: "Ashtanga Yoga", href: "/ashtanga-yoga" },
          { label: "Vinyasa Flow Yoga", href: "/vinyasa-flow-yoga" },
          { label: "Restorative Yoga", href: "/restorative-yoga" },
          { label: "Yin Yoga", href: "/yin-yoga" },
          { label: "Yoga Nidra", href: "/yoga-nidra" },
        ],
      },
      {
        title: "Meditation",
        href: "/meditation",
        items: [
          { label: "Guided Meditation", href: "/guided-meditation" },
          { label: "Mindfulness Meditation", href: "/mindfulness-meditation" },
          { label: "Sound Healing", href: "/sound-healing-meditation" },
          { label: "Tratak (Candle Gazing)", href: "/tratak-candle-gazing-meditation" },
          { label: "Mantra Meditation", href: "/mantra-meditation" },
          { label: "Vipassana-Inspired", href: "/vipassana-inspired-silent-meditation" },
        ],
      },
      {
        title: "Panchakarma",
        href: "/panchkarma",
        items: [
          { label: "Vamana", href: "/vamana-therapeutic-emesis" },
          { label: "Virechana", href: "/virechana-therapeutic-purgation" },
          { label: "Basti", href: "/basti-medicated-enema-therapy" },
          { label: "Nasya", href: "/nasya-nasal-detox-therapy" },
          { label: "Raktamokshana", href: "/raktamokshana-blood-detox-therapy" },
        ],
      },
      {
        title: "Naturopathy",
        href: "/naturopathy",
        items: [
          { label: "Hydrotherapy", href: "/hydrotherapy-water-based-physiotherapy" },
          { label: "Heat & Cold Therapies", href: "/heat-cold-therapies" },
          { label: "Chromotherapy", href: "/chromotherapy-color-healing" },
          { label: "Herbal & Nature-Based", href: "/herbal-nature-based-therapies" },
          { label: "Diet & Detox Programs", href: "/naturopathy-diet-detox-programs" },
        ],
      },
      {
        title: "Physiotherapy",
        href: "/physiotherapy",
        items: [
          { label: "Orthopedic", href: "/orthopedic-physiotherapy" },
          { label: "Neurological", href: "/neurological-physiotherapy" },
          { label: "Manual Therapy", href: "/manual-therapy" },
          { label: "Electrotherapy", href: "/electrotherapy" },
          { label: "Sports Physiotherapy", href: "/sports-physiotherapy" },
        ],
      },
      {
        title: "Infrared Sauna",
        href: "/infrared-sauna-therapy",
        items: [
          { label: "Infrared Sauna Therapy", href: "/infrared-sauna-therapy" },
        ],
      },
    ],
  },
  {
    label: "Facilities",
    href: "/facilities",
    type: "dropdown",
    subItems: [
      { label: "Packages", href: "/ukroots-packages" },
      { label: "Dining", href: "/dining" },
      { label: "Restaurant & Ayurvedic Kitchen", href: "/ukroots-restaurant-ayurvedic-kitchen" },
      { label: "Ukroots Gym", href: "/ukroots-gym" },
      { label: "Ukroots Library", href: "/ukroots-library" },
      { label: "Swimming Pool", href: "/swimming-pool" },
      { label: "Jacuzzi with Sauna", href: "/jacuzzi-with-sauna" },
      { label: "Indoor Pool", href: "/indoor-pool-with-temperature-control" },
      { label: "Outdoor Pool", href: "/outdoor-pool-with-jacuzzi" },
    ],
  },
  {
    label: "Organic Farm",
    href: "/organic-farm",
    type: "dropdown",
    subItems: [
      { label: "Orchard Farm", href: "/orchard-farm" },
      { label: "Permaculture Farm", href: "/permaculture-farm" },
      { label: "Ukroots Herbal Garden", href: "/ukroots-herbal-garden" },
    ],
  },
  {
    label: "Accommodation",
    href: "/accommodations",
    type: "dropdown",
    subItems: [
      { label: "Villa", href: "/villa" },
      { label: "Luxury", href: "/luxury" },
      { label: "A-Frame", href: "/a-frame" },
    ],
  },
  {
    label: "Media & Blogs",
    href: "/blog",
    type: "dropdown",
    subItems: [
      { label: "Gallery", href: "/gallery" },
      { label: "Experiences", href: "/experiences" },
      { label: "Ukroots Winterline", href: "/ukroots-winterline" },
      { label: "Journal / Blog", href: "/blog" },
    ],
  },
  { label: "Contact Us", href: "/contact-us" },
];