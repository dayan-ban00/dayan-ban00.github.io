// Site configuration
// Content: Dayan Ban — Candidate for Chair, IEEE Kitchener-Waterloo

export interface SiteConfig {
  language: string;
  title: string;
  description: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  title: "Dayan Ban — Candidate for Chair, IEEE Kitchener-Waterloo",
  description:
    "Dr. Dayan Ban is a Professor of Electrical and Computer Engineering at the University of Waterloo, an IEEE Senior Member since 2000, and a candidate for Chair of IEEE Kitchener-Waterloo. Learn about his research, service, and contributions to the community.",
};

// Navigation configuration
export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationConfig {
  logo: string;
  links: NavLink[];
  contactLabel: string;
  contactHref: string;
}

export const navigationConfig: NavigationConfig = {
  logo: "Dayan Ban",
  links: [
    { label: "About", href: "#about" },
    { label: "Service", href: "#services" },
    { label: "Achievements", href: "#portfolio" },
    { label: "Endorsements", href: "#testimonials" },
  ],
  contactLabel: "Get in Touch",
  contactHref: "#contact",
};

// Hero section configuration
export interface HeroConfig {
  name: string;
  roles: string[];
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  name: "DAYAN BAN",
  roles: [
    "Professor, University of Waterloo",
    "IEEE Senior Member since 2000",
    "Photonics & Nanotechnology Researcher",
    "Candidate for Chair, IEEE Kitchener-Waterloo",
  ],
  backgroundImage: "/images/hero-bg.jpg",
};

// About section configuration
export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutImage {
  src: string;
  alt: string;
}

export interface AboutConfig {
  label: string;
  description: string;
  experienceValue: string;
  experienceLabel: string;
  stats: AboutStat[];
  images: AboutImage[];
}

export const aboutConfig: AboutConfig = {
  label: "About Me",
  description:
    "I am a Professor of Electrical and Computer Engineering at the University of Waterloo and a proud IEEE member for over 25 years — joining as a student member in 2000 and now serving as a Senior Member. My research spans photonics, terahertz quantum devices, nanotechnology, and sustainable energy, and my group fabricated Canada's first terahertz quantum cascade laser. Beyond research, I have dedicated myself to education as a founding faculty member of Canada's first Nanotechnology Engineering program, and to our local community through more than fifteen years of volunteering in Waterloo Region. I am running for Chair of IEEE Kitchener-Waterloo to give back to the organization that has shaped my career — and to help it better serve every member, from students to seasoned professionals.",
  experienceValue: "25+",
  experienceLabel: "Years of IEEE\nMembership",
  stats: [
    { value: "340", label: "Publications" },
    { value: "40", label: "h-index" },
    { value: "23", label: "Patents & Applications" },
    { value: "$8.1M+", label: "Research Funding as PI" },
  ],
  images: [
    { src: "/images/about-1.jpg", alt: "Dr. Dayan Ban" },
    { src: "/images/about-2.jpg", alt: "Photonics research laboratory" },
    { src: "/images/about-3.jpg", alt: "Engineering education" },
    { src: "/images/about-4.jpg", alt: "Community volunteering in Waterloo Region" },
  ],
};

// Services section configuration
export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
  image: string;
}

export interface ServicesConfig {
  label: string;
  heading: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  label: "Service & Leadership",
  heading: "A Record of Service to IEEE, Academia, and Our Community",
  services: [
    {
      iconName: "Award",
      title: "IEEE & Professional Service",
      description:
        "IEEE Senior Member (member since 2000, #41466758). Associate Editor of the IEEE Canadian Journal of Electrical and Computer Engineering, member of the IEEE Canada award committee, and committee member of IEEE TC4 on Nano-optics, Nano-photonics and Nano-Optoelectronics since 2013.",
      image: "/images/service-1.jpg",
    },
    {
      iconName: "GraduationCap",
      title: "Academic Leadership",
      description:
        "Three-time Associate Director of the Nanotechnology Engineering program (6 years in total) and Associate Director of the Centre for Intelligent Antenna and Radio Systems (CIARS) at the University of Waterloo. Founding faculty member of Canada's first and largest Nanotechnology Engineering undergraduate program.",
      image: "/images/service-2.jpg",
    },
    {
      iconName: "Globe",
      title: "Conferences & Community Building",
      description:
        "Program Chair of the 18th Canadian Semiconductor Science and Technology Conference, long-serving International Advisory Committee member of ICOOPMA, deputy chair of the Canadian committee of IEC TC110, and 50+ keynote and invited talks delivered worldwide.",
      image: "/images/service-3.jpg",
    },
    {
      iconName: "Heart",
      title: "Local Community Volunteering",
      description:
        "Board member of the Waterloo Chinese Canadian Scholar Association, 12 years as Chair of the WCCA Kasen badminton club, 8 years coaching its youth club, and former executive committee member of the Waterloo Region Chinese Community Association.",
      image: "/images/service-4.jpg",
    },
  ],
};

// Portfolio section configuration
export interface ProjectItem {
  title: string;
  category: string;
  year: string;
  image: string;
  featured?: boolean;
}

export interface PortfolioCTA {
  label: string;
  heading: string;
  linkText: string;
  linkHref: string;
}

export interface PortfolioConfig {
  label: string;
  heading: string;
  description: string;
  projects: ProjectItem[];
  cta: PortfolioCTA;
  viewAllLabel: string;
}

export const portfolioConfig: PortfolioConfig = {
  label: "Key Achievements",
  heading: "Milestones in Research, Education, and Service",
  description:
    "A selection of contributions spanning terahertz quantum photonics, infrared imaging, green energy technology, engineering education, and mentorship — work recognized by institutions across Canada and internationally.",
  projects: [
    {
      title: "Canada's First Terahertz Quantum Cascade Laser",
      category: "Research Milestone",
      year: "2004–2012",
      image: "/images/portfolio-1.jpg",
      featured: true,
    },
    {
      title: "First Hybrid Optical Upconversion Imaging Device",
      category: "Pioneering Devices",
      year: "2005–2011",
      image: "/images/portfolio-2.jpg",
    },
    {
      title: "Nanogenerators & Green Energy Technology",
      category: "Emerging Field Leadership",
      year: "2015–2024",
      image: "/images/portfolio-3.jpg",
    },
    {
      title: "Founding Nanotechnology Engineering Education",
      category: "Education",
      year: "2005–Present",
      image: "/images/portfolio-4.jpg",
    },
    {
      title: "Training the Next Generation of Engineers",
      category: "Mentorship & HQP Training",
      year: "2006–Present",
      image: "/images/portfolio-5.jpg",
    },
  ],
  cta: {
    label: "Election 2026",
    heading: "Learn more about my vision for IEEE Kitchener-Waterloo",
    linkText: "Get in Touch",
    linkHref: "#contact",
  },
  viewAllLabel: "View Full CV",
};

// Testimonials section configuration
export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
  rating: number;
}

export interface TestimonialsConfig {
  label: string;
  heading: string;
  testimonials: TestimonialItem[];
}

export const testimonialsConfig: TestimonialsConfig = {
  label: "Endorsements",
  heading: "What Fellow Engineers Say",
  testimonials: [
    {
      quote:
        "Dr. Ban is one of the world's foremost and accomplished researchers in the field of nanoelectronic and optoelectronic devices. Dayan is without question Canada's leading researcher in this emerging area and is internationally renowned for his pioneering contributions.",
      author: "Dr. George Xiao",
      role: "Principal Research Officer, FEIC, FCAE, FIEEE",
      company: "National Research Council Canada",
      image: "/images/testimonial-1.jpg",
      rating: 5,
    },
    {
      quote:
        "Dr Ban is internationally known for a wide range of his innovations and pioneering works in photonics, nanoelectronics and metrology development. He has established himself as an international leader in his research areas.",
      author: "Prof. Safa Kasap",
      role: "Distinguished Professor, FRSC, FCAE, FEIC, FIEEE",
      company: "University of Saskatchewan",
      image: "/images/testimonial-2.jpg",
      rating: 5,
    },
  ],
};

// CTA section configuration
export interface CTAConfig {
  tags: string[];
  heading: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  email: string;
  backgroundImage: string;
}

export const ctaConfig: CTAConfig = {
  tags: ["IEEE Senior Member", "Professor, UWaterloo", "P.Eng., Ontario"],
  heading: "Let's Build a Stronger IEEE Kitchener-Waterloo Together",
  description:
    "The election is days away. Whether you are a student member, a young professional, or a longtime volunteer, I would love to hear what you want from our chapter — and I would be honoured to earn your vote.",
  buttonText: "Email Me",
  buttonHref: "mailto:dban@uwaterloo.ca",
  email: "dban@uwaterloo.ca",
  backgroundImage: "/images/cta-bg.jpg",
};

// Footer section configuration
export interface FooterLinkColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface FooterConfig {
  logo: string;
  description: string;
  columns: FooterLinkColumn[];
  socialLinks: SocialLink[];
  newsletterHeading: string;
  newsletterDescription: string;
  newsletterButtonText: string;
  newsletterPlaceholder: string;
  copyright: string;
  credit: string;
}

export const footerConfig: FooterConfig = {
  logo: "Dayan Ban",
  description:
    "Professor of Electrical and Computer Engineering at the University of Waterloo, IEEE Senior Member, and candidate for Chair of IEEE Kitchener-Waterloo.",
  columns: [
    {
      title: "Navigate",
      links: [
        { label: "About", href: "#about" },
        { label: "Service", href: "#services" },
        { label: "Achievements", href: "#portfolio" },
        { label: "Endorsements", href: "#testimonials" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Email", href: "mailto:dban@uwaterloo.ca" },
        { label: "GitHub", href: "https://github.com/dayan-ban00" },
        {
          label: "University of Waterloo",
          href: "https://uwaterloo.ca/electrical-computer-engineering/",
        },
      ],
    },
  ],
  socialLinks: [
    { iconName: "Mail", href: "mailto:dban@uwaterloo.ca", label: "Email" },
    { iconName: "Github", href: "https://github.com/dayan-ban00", label: "GitHub" },
  ],
  newsletterHeading: "",
  newsletterDescription: "",
  newsletterButtonText: "",
  newsletterPlaceholder: "",
  copyright: "© 2026 Dayan Ban. All rights reserved.",
  credit: "Candidate for Chair, IEEE Kitchener-Waterloo",
};
