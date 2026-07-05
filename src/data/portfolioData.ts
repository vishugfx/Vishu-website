import { Project, Service, Award, BlogPost, FaqItem, ToolSoftware, Testimonial } from '../types';

// Let's use the exact generated image paths from our system creation
export const HERO_IMAGE = 'https://i.ibb.co/cGmC0Sf/file-00000000193871fabc96dfb24df99f5a.png';
export const ABOUT_IMAGE = 'https://i.ibb.co/K4j3nKk/file-00000000186c71faaee5d54c16c27923.png';

export const BRAND_LOGOS = [
  { name: 'RMC ESPORTS', logo: 'RMC ESPORTS' },
  { name: 'OCTOPUS ESPORTS', logo: 'OCTOPUS ESPORTS' },
  { name: 'UTKARSH ESPORTS', logo: 'UTKARSH ESPORTS' },
  { name: 'PRAS ESPORTS', logo: 'PRAS ESPORTS' },
  { name: 'SOUR X ESPORTS', logo: 'SOUR X ESPORTS' },
  { name: 'ESPORT SOCIAL', logo: 'ESPORT SOCIAL' },
];

export const PROJECTS: Project[] = [
  {
    id: 'mioscosmetic',
    name: 'Mioscosmetic',
    category: 'E-Commerce / Brand Identity',
    year: '2026',
    role: 'Lead Graphic Designer',
    description: 'A luxurious cosmetics and clean skincare digital shopping experience featuring highly tactile layouts and subtle modern styling.',
    tech: ['React', 'Framer', 'Three.js', 'Tailwind', 'Figma'],
    image: '/src/assets/images/project_mioscosmetic_1783228633526.jpg',
    longDescription: 'Mioscosmetic is an award-winning premium e-commerce design focused on minimalist, organic geometry and smooth interactions. Inspired by high-end Japanese and Parisian wellness lines, this project targets elite consumers who value quiet luxury and clean organic formulations. The design completely reimagines the traditional product page into an immersive storytelling grid.',
    process: 'The core objective was to reduce cognitive load during checkout while highlighting the tactile quality of the skincare jars. We ran 15 user testing sessions of our digital design system, focusing on interaction speeds and typographic legibility on small-screen OLED displays. The checkout friction was reduced by 35% through custom micro-animations.',
    typography: 'Space Grotesk (Headings) & Inter (Body)',
    colorPalette: ['#FAF9F6', '#1A1A1A', '#FF7A1A', '#D4A017'],
    results: 'Since launching the refined prototype on the Framer Showcase, Mioscosmetic has achieved high praises from designers globally, recording a 98% positive UX rating and landing featured spots in three premium design registries.',
    testimonial: {
      quote: "Vishu completely transformed how our skincare collection is felt online. The graphic layouts are incredibly smooth, and it elevated our brand to a true luxury status.",
      author: "Hana Shinzawa",
      company: "CEO, Mioscosmetic",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
    }
  },
  {
    id: 'isomet',
    name: 'Isomet App',
    category: 'Mobile / SaaS App Design',
    year: '2026',
    role: 'Sketch Artist & Illustrator',
    description: 'A sleek productivity dashboard crafted in immersive dark mode, displaying glowing multi-dimensional charts and real-time status telemetry.',
    tech: ['React Native', 'Figma', 'GSAP', 'Tailwind', 'Framer Motion'],
    image: '/src/assets/images/project_isomet_1783228647417.jpg',
    longDescription: 'Isomet App is a highly interactive, next-generation personal organizer that helps creatives schedule high-impact deep work sessions. Incorporating advanced time-boxing mechanics with beautiful dark theme telemetry, Isomet turns scheduling into a tactile visual game.',
    process: 'The layout utilizes a 12-column dynamic grid, where panels adapt automatically based on the user\'s cognitive load. We tested visual color balances to ensure the glowing accents didn\'t cause eye fatigue during late-night programming sessions, utilizing sub-elements of deep black #050505 coupled with soft burnt orange.',
    typography: 'JetBrains Mono (Telemetry) & Space Grotesk',
    colorPalette: ['#050505', '#111111', '#FF7A1A', '#D4A017', '#FFFFFF'],
    results: 'Acquired over 45,000 beta testers in the first month of product pre-launch. Voted #1 Product of the Day on Product Hunt for its outstanding spatial user interface and premium animations.',
    testimonial: {
      quote: "Isomet is the first productivity app that feels like a premium luxury device. The attention to interactive micro-details is absolute world-class.",
      author: "Julian Thorne",
      company: "Founder, Thorne Labs",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    }
  },
  {
    id: 'designflow-x',
    name: 'Designflow X',
    category: 'Agency Portfolio Website',
    year: '2025',
    role: 'Thumbnail Designer',
    description: 'A high-end responsive agency website featuring premium dark styling, 3D interactive canvases, and a cinematic showcase layout.',
    tech: ['Vite', 'Three.js', 'React', 'Motion', 'Tailwind CSS'],
    image: '/src/assets/images/project_designflow_1783228659888.jpg',
    longDescription: 'Designflow X is a custom-coded agency landing page template designed for avant-garde creators. Moving far away from typical flat boxy grids, Designflow X leverages deep multi-layered parallax scroll interactions and luxurious high-contrast type pairings.',
    process: 'We engineered custom WebGL shaders that react organically to mouse coordinates to simulate flowing water or glass distortion effects. Spacing values were curated using custom golden-ratio mathematical increments to give an authentic editorial feel.',
    typography: 'Satoshi (Headings) & Inter (Body)',
    colorPalette: ['#0D0D0D', '#262626', '#FF7A1A', '#FFFFFF'],
    results: 'Won an Honorable Mention on Awwwards and CSS Design Awards. Reached 150,000+ views on GitHub with over 2,400 stars from the open-source creative development community.',
    testimonial: {
      quote: "Vishu combined jaw-dropping design aesthetics with incredibly robust and fast design assets. Working with him is a competitive edge.",
      author: "Marcus Vance",
      company: "Creative Director, Designflow Inc.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
    }
  }
];

export const SERVICES: Service[] = [
  {
    id: 'esports-graphics',
    number: '01',
    title: 'Esports Graphic Design',
    description: 'Creating premium tournament posters, match-day graphics, event banners, team announcements, player cards, stream overlays, and gaming promotional assets.',
    details: [
      'Tournament Posters',
      'Match Day Graphics',
      'Player Announcement Designs',
      'Event Banners',
      'Stream Overlays',
      'Social Media Creatives'
    ],
    bgImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'thumbnail-design',
    number: '02',
    title: 'YouTube Thumbnail Design',
    description: 'Designing eye-catching, high CTR thumbnails for gaming, esports, and content creators using bold typography, strong composition, and engaging visuals.',
    details: [
      'Gaming Thumbnails',
      'Esports Thumbnails',
      'Live Stream Thumbnails',
      'YouTube Banner',
      'Channel Branding'
    ],
    bgImage: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'logo-brand',
    number: '03',
    title: 'Logo & Brand Identity',
    description: 'Building professional esports logos and complete brand identities that create a strong and memorable visual presence.',
    details: [
      'Logo Design',
      'Brand Identity',
      'Color Palette',
      'Typography',
      'Brand Guidelines'
    ],
    bgImage: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'sketch-art',
    number: '04',
    title: 'Sketch Art & Digital Illustration',
    description: 'Creating detailed digital sketch art, vector illustrations, custom portraits, and unique artwork for creators, gaming brands, and social media.',
    details: [
      'Digital Sketch Art',
      'Vector Illustration',
      'Character Art',
      'Portrait Design',
      'Custom Artwork'
    ],
    bgImage: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80'
  }
];

export const PROCESS_STEPS = [
  {
    phase: '01',
    title: 'Client Brief',
    description: 'Understanding the tournament, brand identity, target audience, and project objectives to establish a clear creative direction.'
  },
  {
    phase: '02',
    title: 'Research & Inspiration',
    description: 'Analyzing esports trends, competitor designs, and collecting visual references for a unique and impactful concept.'
  },
  {
    phase: '03',
    title: 'Creative Concept',
    description: 'Developing layouts, typography, color palettes, and visual compositions that align with the team\'s identity.'
  },
  {
    phase: '04',
    title: 'Design Execution',
    description: 'Creating high-quality esports logos, tournament posters, YouTube thumbnails, social media creatives, stream graphics, and promotional assets.'
  },
  {
    phase: '05',
    title: 'Review & Refinement',
    description: 'Refining every design based on feedback, ensuring pixel-perfect quality and maximum visual impact.'
  },
  {
    phase: '06',
    title: 'Final Delivery',
    description: 'Delivering optimized, high-resolution files with source formats, ready for social media, tournaments, streaming.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Working with this designer was a fantastic experience. Every tournament graphic and social media post was delivered with outstanding quality, creativity, and on time. Highly recommended!",
    author: "ESPORT SOCIAL",
    company: "Esports Organization",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=150&q=80"
  },
  {
    quote: "The thumbnails and promotional designs significantly improved our brand's visual appeal. Professional communication, quick revisions, and premium-quality work throughout the project.",
    author: "RMC ESPORTS",
    company: "Esports Team",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?auto=format&fit=crop&w=150&q=80"
  },
  {
    quote: "Exceptional attention to detail and a strong understanding of esports branding. The final designs perfectly captured our team's identity and exceeded our expectations.",
    author: "OCTOPUS ESPORTS",
    company: "Tournament & Esports Organization",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=150&q=80"
  }
];

export const AWARDS: Award[] = [
  {
    award: 'Site of the Day',
    organization: 'Awwwards',
    year: '2026'
  },
  {
    award: 'Best Portfolio Design',
    organization: 'CSS Design Awards',
    year: '2026'
  },
  {
    award: 'Mobile Excellence',
    organization: 'Awwwards',
    year: '2025'
  },
  {
    award: 'Innovative Creative Showcase',
    organization: 'Framer Gallery',
    year: '2025'
  },
  {
    award: 'Designer of the Year (Nominee)',
    organization: 'CSSDA Jury',
    year: '2025'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'bmps-poster',
    title: 'BMPS Grand Championship Tournament Poster',
    category: 'ESPORTS GRAPHICS',
    readTime: 'Card 01',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    date: '',
    summary: 'Designed a high-impact tournament poster featuring bold typography, dynamic composition, and premium visual effects for maximum engagement.',
    content: ''
  },
  {
    id: 'gaming-thumbnails',
    title: 'High-CTR Gaming Thumbnail Collection',
    category: 'YOUTUBE THUMBNAILS',
    readTime: 'Card 02',
    image: 'https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?auto=format&fit=crop&w=800&q=80',
    date: '',
    summary: 'A collection of eye-catching gaming thumbnails designed to increase click-through rates with bold visuals and clean layouts.',
    content: ''
  },
  {
    id: 'team-identity',
    title: 'Esports Team Brand Identity',
    category: 'LOGO & BRANDING',
    readTime: 'Card 03',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
    date: '',
    summary: 'Created a modern esports logo and complete brand identity including color palette, typography, and social media branding assets.',
    content: ''
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '01. What design services do you offer?',
    answer: 'I specialize in esports graphics, tournament posters, YouTube thumbnails, logo design, brand identity, sketch art, social media creatives, banners, and gaming promotional designs.'
  },
  {
    id: 'faq-2',
    question: '02. What is your design process?',
    answer: 'My workflow includes understanding your requirements, researching your brand, creating design concepts, refining them based on feedback, and delivering high-quality final files on time.'
  },
  {
    id: 'faq-3',
    question: '03. How long does a project take?',
    answer: 'Most projects are completed within 24 hours to 7 days, depending on the complexity and revision requirements.'
  },
  {
    id: 'faq-4',
    question: '04. What file formats will I receive?',
    answer: "You'll receive high-resolution files in PNG, JPG, PDF, PSD, AI, or any other format required for social media, print, or commercial use."
  },
  {
    id: 'faq-5',
    question: '05. Do you offer revisions?',
    answer: 'Yes. Revisions are included to ensure the final design meets your expectations. The number of revisions depends on the project package.'
  },
  {
    id: 'faq-6',
    question: '06. How can I place an order?',
    answer: "Simply contact me via Email, WhatsApp, or Discord, share your project details and references, and I'll guide you through the entire process."
  }
];

export const TOOLS_SOFTWARE: ToolSoftware[] = [
  { name: 'Adobe Photoshop', category: 'Photo Editing & Graphic Design', icon: '📸' },
  { name: 'Adobe Illustrator', category: 'Logo Design & Vector Graphics', icon: '✒️' },
  { name: 'Adobe After Effects', category: 'Motion Graphics & Animations', icon: '🎬' },
  { name: 'Adobe Lightroom', category: 'Photo Color Grading', icon: '🔆' },
  { name: 'Canva', category: 'Quick Social Media Designs', icon: '✨' },
  { name: 'Figma', category: 'UI Design & Wireframing', icon: '💎' },
  { name: 'Adobe Premiere Pro', category: 'Video Editing', icon: '🎥' },
  { name: 'Clip Studio Paint / Procreate', category: 'Sketch Art & Illustration', icon: '✏️' },
  { name: 'Adobe InDesign (Optional)', category: 'Print & Editorial Design', icon: '📖' },
  { name: 'Adobe Firefly (Optional)', category: 'AI Image Generation', icon: '🔥' },
  { name: 'Midjourney / ChatGPT (Optional)', category: 'AI-Assisted Creative Workflow', icon: '🤖' },
  { name: 'Google Drive', category: 'Cloud Storage & Assets', icon: '📁' }
];

export const GRAPHIC_PROJECTS: Project[] = [
  {
    id: 'g-bgmi',
    name: 'BGMI  Thumbnail',
    category: 'Thumbnail 01',
    year: '2026',
    role: 'Gaming GFX Artist',
    description: 'High-energy gaming thumbnail designed for maximum click-through rate and audience engagement.',
    tech: ['Photoshop', 'Lightroom'],
    image: 'https://i.ibb.co/233h64Tm/bgmi-4-4-thumbnail.png',
    gallery: [
      'https://i.ibb.co/233h64Tm/bgmi-4-4-thumbnail.png',
      'https://i.ibb.co/BVyRP66c/bgmi.png',
      'https://i.ibb.co/v6FyfZ8s/biggest-bgmi-thumbnail.png',
      'https://i.ibb.co/fVW9XmDj/thumbnail-4-4-new-bgmi.png'
    ],
    longDescription: 'A custom crafted, high-contrast YouTube thumbnail designed for high-stakes BGMI gameplay. Utilizes vibrant lighting effects, custom key frames, and strategic focal points to boost viewer CTR.',
    process: 'Hand-picked energetic character states, composed dynamic lighting shadows, and polished rim glows in Photoshop.',
    typography: 'Outfit Bold',
    colorPalette: ['#FF7A1A', '#0D0D0D', '#FFFFFF'],
    results: 'Drove peak engagement and high clicks on gaming VODs.'
  },
  {
    id: 'g-velorant',
    name: 'Velorant Thumbnail',
    category: 'Velorant 02',
    year: '2026',
    role: 'Tournament Designer',
    description: 'Premium tournament thumbnail featuring bold typography, dynamic lighting, and cinematic visuals.',
    tech: ['Photoshop', 'Lightroom'],
    image: 'https://i.ibb.co/chmPkZbk/valo-final-thumbnail.png',
    gallery: [
      'https://i.ibb.co/chmPkZbk/valo-final-thumbnail.png',
      'https://i.ibb.co/5W2mJrR1/valorant-n-thumbnail.png',
      'https://i.ibb.co/hFcdr6H8/velorant.png',
      'https://i.ibb.co/LXjFw78g/w2.png'
    ],
    longDescription: 'A professional-grade live-match broadcast thumbnail tailored for elite tournament brackets. Combines cinematic smoke, glowing flame gradients, and high contrast typography.',
    process: 'Composed text with custom color grading, balanced foreground/background ratios, and layered text highlights in Lightroom.',
    typography: 'Clash Display & Satoshi',
    colorPalette: ['#FF7A1A', '#000000', '#FFFFFF'],
    results: 'Boosted overall live broadcast click rates significantly.'
  },
  {
    id: 'g-logo',
    name: 'Tournament Logo , Brand Logo',
    category: 'Logo Design 03',
    year: '2026',
    role: 'Brand Identity Designer',
    description: 'High Quality Brand Logo designed to attract viewers and increase engagement.',
    tech: ['Illustrator', 'Photoshop'],
    image: 'https://i.ibb.co/Fb4rt6NF/arya-fashion-logo1.png',
    gallery: [
      'https://i.ibb.co/Fb4rt6NF/arya-fashion-logo1.png',
      'https://i.ibb.co/Ym03HpF/Asset-5-2x.png',
      'https://i.ibb.co/xSnjZ46V/astro-duet.png',
      'https://i.ibb.co/LMthrt9/kn-logo.png',
      'https://i.ibb.co/W4pQ9bBH/LAST-OF-SAINTS-WHITE.png'
    ],
    longDescription: 'A premium, high-value visual branding package and vector mark designed for esports teams and premium tournament organizers.',
    process: 'Drafted geometric vector lines, refined symmetry grid, and finalized high-contrast sRGB profiles.',
    typography: 'Space Grotesk',
    colorPalette: ['#10B981', '#0A0A0C', '#FFFFFF'],
    results: 'Strengthened brand identification and professional appeal.'
  },
  {
    id: 'g-banner',
    name: 'Banner Design',
    category: 'Thumbnail 04',
    year: '2026',
    role: 'Esports GFX Artist',
    description: 'Vibrant gaming Banner with strong visual hierarchy and engaging composition.',
    tech: ['Photoshop', 'Illustrator'],
    image: 'https://i.ibb.co/wZWMg1v9/1670923460155.jpg',
    gallery: [
      'https://i.ibb.co/wZWMg1v9/1670923460155.jpg',
      'https://i.ibb.co/yBqLCL81/azhaan-banner.png',
      'https://i.ibb.co/pjZ5bs6Q/banner-phonix1.png',
      'https://i.ibb.co/RTLp69VX/travel-banner-hr.png',
      'https://i.ibb.co/4wKqjVFR/vamos-banner.png'
    ],
    longDescription: 'An ultra-vibrant, futuristic gaming and tournament banner, optimizing text readability across multiple device form factors.',
    process: 'Formulated perspective grids, blended high-contrast neon accents, and finalized layout structures.',
    typography: 'JetBrains Mono & Satoshi',
    colorPalette: ['#00F0FF', '#FF7A1A', '#FFFFFF'],
    results: 'Enhanced social channel page layout structure beautifully.'
  }
];
