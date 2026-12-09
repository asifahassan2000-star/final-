/**
 * Centralized SEO & Social Metadata Configuration for UCP Bahawalpur Campus
 * Conforms to applet-seo skill specifications, OpenGraph, Twitter Cards & Schema.org JSON-LD standards.
 */

export interface PageSeoConfig {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  ogType?: 'website' | 'article' | 'profile';
  ogImage?: string;
  ogImageAlt?: string;
  robots?: string;
  omitCanonical?: boolean;
  schema?: Record<string, any>;
}

export const BASE_SITE_URL = 'https://ucpbwp.pk';
export const OFFICIAL_DOMAIN = 'https://ucp.edu.pk';
export const SITE_NAME = 'UCP Bahawalpur Campus | University of Central Punjab';
export const DEFAULT_OG_IMAGE = 'https://ucpbwp.pk/assets/campus/hero_campus_night_flagship.webp';

export const SEO_PAGES_CONFIG: Record<string, PageSeoConfig> = {
  home: {
    title: 'UCP Bahawalpur Campus | University of Central Punjab',
    description: 'Explore UCP Bahawalpur Campus: accredited BS and ADP programs, admissions, transparent fee structure, merit scholarships, campus facilities, and faculty.',
    keywords: 'ucp bahawalpur campus, ucp bwp, university of central punjab bahawalpur, ucp admissions, ucp fee structure, ucp scholarships, constituent college ucp campus bahawalpur, bs computer science bahawalpur, adp artificial intelligence bahawalpur, best university in bahawalpur',
    canonicalPath: '/',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'UCP Bahawalpur Campus Flagship Building Night Illumination',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['CollegeOrUniversity', 'EducationalOrganization'],
          '@id': `${BASE_SITE_URL}/#university`,
          name: 'University of Central Punjab Bahawalpur Campus',
          legalName: 'University of Central Punjab Bahawalpur Campus',
          alternateName: [
            'UCP Bahawalpur',
            'UCP Bahawalpur Campus',
            'UCP BWP',
            'Constituent College UCP Campus Bahawalpur',
            'University of Central Punjab Bahawalpur'
          ],
          url: `${BASE_SITE_URL}/`,
          logo: `${BASE_SITE_URL}/assets/ucp-official-logo.png`,
          image: DEFAULT_OG_IMAGE,
          description: 'Official UCP Bahawalpur Campus (Constituent College) offering HEC-recognized undergraduate BS and Associate Degree (ADP) programs under the University of Central Punjab and Punjab Group of Colleges.',
          parentOrganization: {
            '@type': 'CollegeOrUniversity',
            name: 'University of Central Punjab',
            alternateName: 'UCP Lahore',
            url: 'https://ucp.edu.pk',
            parentOrganization: {
              '@type': 'EducationalOrganization',
              name: 'Punjab Group of Colleges',
              alternateName: 'PGC',
              url: 'https://pgc.edu'
            }
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Constituent College, UCP Campus, Airport Road',
            addressLocality: 'Bahawalpur',
            addressRegion: 'Punjab',
            postalCode: '63100',
            addressCountry: 'PK'
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: '29.3544',
            longitude: '71.6918'
          },
          telephone: '+92-62-2202030',
          email: 'Principal.bahawalpur@ucp.edu.pk',
          sameAs: [
            'https://www.facebook.com/profile.php?id=61583228356324',
            'https://maps.app.goo.gl/ud9Sz3ZLR7zt9aiT7',
            'https://ucp.edu.pk'
          ]
        },
        {
          '@type': 'WebSite',
          '@id': `${BASE_SITE_URL}/#website`,
          url: `${BASE_SITE_URL}/`,
          name: 'UCP Bahawalpur Campus | University of Central Punjab',
          publisher: {
            '@id': `${BASE_SITE_URL}/#university`
          },
          inLanguage: 'en-PK'
        }
      ]
    }
  },

  programmes: {
    title: 'Academic Programmes (BS & ADP) | UCP Bahawalpur Campus',
    description: 'Explore 25 accredited BS, BBA, and ADP programs at UCP Bahawalpur Campus across Computing, Business, Natural Sciences, and Social Sciences.',
    keywords: 'ucp bahawalpur programmes, bs computer science bahawalpur, bba bahawalpur, adp computer science bahawalpur, degree programs ucp bwp, artificial intelligence bahawalpur',
    canonicalPath: '/programs',
    ogType: 'website',
    ogImage: `${BASE_SITE_URL}/assets/campus/11_academics_classroom.webp`,
    ogImageAlt: 'UCP Bahawalpur Academic Programmes and Lecture Classrooms',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${BASE_SITE_URL}/programs#webpage`,
      name: 'Academic Programmes (BS & ADP) | UCP Bahawalpur Campus',
      url: `${BASE_SITE_URL}/programs`,
      description: '25 accredited undergraduate BS, BBA, and Associate Degree programs in Computing, AI, Business, Sciences, and Humanities at UCP Bahawalpur Campus.',
      isPartOf: {
        '@id': `${BASE_SITE_URL}/#website`
      },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Academic Programmes', item: `${BASE_SITE_URL}/programs` }
        ]
      },
      mainEntity: {
        '@type': 'ItemList',
        name: 'Degree Programmes Offered at UCP Bahawalpur Campus',
        itemListElement: [
          {
            '@type': 'EducationalOccupationalProgram',
            name: 'BS Computer Science',
            educationalProgramMode: 'Full-time',
            timeToComplete: 'P4Y',
            provider: { '@id': `${BASE_SITE_URL}/#university` }
          },
          {
            '@type': 'EducationalOccupationalProgram',
            name: 'BBA (Bachelor of Business Administration)',
            educationalProgramMode: 'Full-time',
            timeToComplete: 'P4Y',
            provider: { '@id': `${BASE_SITE_URL}/#university` }
          },
          {
            '@type': 'EducationalOccupationalProgram',
            name: 'BS Business Analytics',
            educationalProgramMode: 'Full-time',
            timeToComplete: 'P4Y',
            provider: { '@id': `${BASE_SITE_URL}/#university` }
          },
          {
            '@type': 'EducationalOccupationalProgram',
            name: 'BS Biotechnology',
            educationalProgramMode: 'Full-time',
            timeToComplete: 'P4Y',
            provider: { '@id': `${BASE_SITE_URL}/#university` }
          },
          {
            '@type': 'EducationalOccupationalProgram',
            name: 'ADP Artificial Intelligence',
            educationalProgramMode: 'Full-time',
            timeToComplete: 'P2Y',
            provider: { '@id': `${BASE_SITE_URL}/#university` }
          },
          {
            '@type': 'EducationalOccupationalProgram',
            name: 'ADP Software Engineering',
            educationalProgramMode: 'Full-time',
            timeToComplete: 'P2Y',
            provider: { '@id': `${BASE_SITE_URL}/#university` }
          },
          {
            '@type': 'EducationalOccupationalProgram',
            name: 'ADP Cyber Security',
            educationalProgramMode: 'Full-time',
            timeToComplete: 'P2Y',
            provider: { '@id': `${BASE_SITE_URL}/#university` }
          }
        ]
      }
    }
  },

  faculty: {
    title: 'Faculty Directory & Professors | UCP Bahawalpur Campus',
    description: 'Meet distinguished faculty, PhD scholars, and academic mentors at UCP Bahawalpur Campus dedicated to teaching excellence and student research.',
    keywords: 'ucp bahawalpur faculty, professors ucp bwp, computer science teachers bahawalpur, faculty directory ucp bahawalpur',
    canonicalPath: '/faculty',
    ogType: 'website',
    ogImage: `${BASE_SITE_URL}/assets/campus/faculty_foit.webp`,
    ogImageAlt: 'UCP Bahawalpur Faculty Mentorship and Academic Guidance',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': `${BASE_SITE_URL}/faculty#webpage`,
      name: 'UCP Bahawalpur Faculty Directory',
      url: `${BASE_SITE_URL}/faculty`,
      description: 'Qualified and experienced academic leaders and instructors at UCP Bahawalpur.',
      isPartOf: { '@id': `${BASE_SITE_URL}/#website` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Faculty Directory', item: `${BASE_SITE_URL}/faculty` }
        ]
      }
    }
  },

  admissions: {
    title: 'Admissions Fall 2026 & Campus Visit | UCP Bahawalpur',
    description: 'Apply online for Fall 2026 admissions at UCP Bahawalpur Campus. Check eligibility, campus tour hours (Mon–Fri 8 AM–4 PM), and faculty counseling.',
    keywords: 'ucp bahawalpur admissions, apply online ucp bwp, ucp fall 2026 admissions, ucp bahawalpur eligibility, university admission bahawalpur',
    canonicalPath: '/admissions',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'UCP Bahawalpur Admissions and Campus Experience',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${BASE_SITE_URL}/admissions#webpage`,
      name: 'Admissions Fall 2026 & Campus Visit | UCP Bahawalpur Campus',
      url: `${BASE_SITE_URL}/admissions`,
      description: 'Admissions process, campus tour guidance, eligibility requirements, and online application portal for UCP Bahawalpur Campus.',
      isPartOf: { '@id': `${BASE_SITE_URL}/#website` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Admissions', item: `${BASE_SITE_URL}/admissions` }
        ]
      }
    }
  },

  contact: {
    title: 'Contact Us & Campus Map | UCP Bahawalpur Campus',
    description: 'Contact UCP Bahawalpur Campus at Airport Road, Bahawalpur: 062-2202030 / 062-2202050, Principal.bahawalpur@ucp.edu.pk, Mon–Fri 8 AM–4 PM.',
    keywords: 'ucp bahawalpur contact, ucp bwp phone number, ucp bahawalpur address, ucp airport road bahawalpur map, admissions office bahawalpur',
    canonicalPath: '/contact',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'UCP Bahawalpur Campus Location and Contact Information',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      '@id': `${BASE_SITE_URL}/contact#webpage`,
      name: 'Contact Us & Campus Location | UCP Bahawalpur Campus',
      url: `${BASE_SITE_URL}/contact`,
      description: 'Official phone numbers, email, visiting hours, and interactive campus map for University of Central Punjab Bahawalpur Campus.',
      isPartOf: { '@id': `${BASE_SITE_URL}/#website` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${BASE_SITE_URL}/contact` }
        ]
      },
      mainEntity: { '@id': `${BASE_SITE_URL}/#university` }
    }
  },

  'campus-life': {
    title: 'Campus Life, Events & Societies | UCP Bahawalpur',
    description: 'Explore student life at UCP Bahawalpur Campus: official 2025–2026 campus events, student societies, sports tournaments, and UCP Elite Network.',
    keywords: 'ucp bahawalpur campus life, student societies ucp bwp, sports gala bahawalpur, university events bahawalpur, student club ucp',
    canonicalPath: '/campus-life',
    ogType: 'website',
    ogImage: `${BASE_SITE_URL}/assets/campus-life/jeep-rally-main.jpg`,
    ogImageAlt: 'UCP Bahawalpur Campus Life and Student Activities',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${BASE_SITE_URL}/campus-life#webpage`,
      name: 'Campus Life, Events & Societies | UCP Bahawalpur',
      url: `${BASE_SITE_URL}/campus-life`,
      description: 'Official archive of collegiate events, student societies, sports galas, academic workshops, and student life at UCP Bahawalpur Campus.',
      isPartOf: { '@id': `${BASE_SITE_URL}/#website` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Campus Life', item: `${BASE_SITE_URL}/campus-life` }
        ]
      }
    }
  },

  scholarships: {
    title: 'Scholarships & Fee Concessions | UCP Bahawalpur',
    description: 'Explore up to 50% merit scholarships, 25% PGC alumni discounts, kinship support, and need-based financial aid at UCP Bahawalpur Campus.',
    keywords: 'ucp bahawalpur scholarships, merit scholarship bahawalpur, pgc alumni fee concession, financial aid ucp bwp',
    canonicalPath: '/scholarship',
    ogType: 'website',
    ogImage: `${BASE_SITE_URL}/assets/campus/4_admissions_entrance_red_carpet.webp`,
    ogImageAlt: 'UCP Bahawalpur Scholarships and Academic Honors',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${BASE_SITE_URL}/scholarship#webpage`,
      name: 'Scholarships & Merit Fee Concessions | UCP Bahawalpur Campus',
      url: `${BASE_SITE_URL}/scholarship`,
      description: 'Academic scholarships covering up to 50% tuition, 25% PGC alumni concession, kinship discounts, sports talent, and financial aid at UCP Bahawalpur Campus.',
      isPartOf: { '@id': `${BASE_SITE_URL}/#website` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Scholarships', item: `${BASE_SITE_URL}/scholarship` }
        ]
      },
      mainEntity: {
        '@type': 'Grant',
        name: 'UCP Bahawalpur Merit Scholarships & Tuition Concessions',
        funder: { '@id': `${BASE_SITE_URL}/#university` },
        description: 'Merit-based fee concessions based on Intermediate percentage and semester CGPA, PGC alumni discount, kinship aid, and talent scholarships.'
      }
    }
  },

  'fee-structure': {
    title: 'Fee Structure & Tuition Schedules | UCP Bahawalpur',
    description: 'View Fall 2026 tuition fees, PKR 4,400+ credit hour rates, one-time charges, and 0% surcharge installment plans at UCP Bahawalpur Campus.',
    keywords: 'ucp bahawalpur fee structure, bs tuition fees bahawalpur, adp fees ucp bwp, university fee installment bahawalpur',
    canonicalPath: '/fee-structure',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'UCP Bahawalpur Official Tuition Fee Guidelines',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${BASE_SITE_URL}/fee-structure#webpage`,
      name: 'Official Fee Structure & Tuition | UCP Bahawalpur Campus',
      url: `${BASE_SITE_URL}/fee-structure`,
      description: 'Transparent credit-hour based fee structure, admission fees, and installment schedules for BS and ADP programs at UCP Bahawalpur Campus.',
      isPartOf: { '@id': `${BASE_SITE_URL}/#website` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Fee Structure', item: `${BASE_SITE_URL}/fee-structure` }
        ]
      },
      mainEntity: {
        '@type': 'PriceSpecification',
        name: 'UCP Bahawalpur Tuition Fee Structure',
        priceCurrency: 'PKR',
        description: 'Per-credit-hour tuition pricing (PKR 4,400 to PKR 6,800/credit hr), semester registration fees, and installment schedules.'
      }
    }
  },

  legacy: {
    title: 'Our Legacy & 40-Year Heritage | UCP Bahawalpur Campus',
    description: 'Discover the 40-year educational heritage of Punjab Group of Colleges and the founding of UCP Bahawalpur Campus in Southern Punjab.',
    keywords: 'ucp bahawalpur legacy, punjab group of colleges history, ucp lahore constituent college, pgc education heritage',
    canonicalPath: '/legacy',
    ogType: 'website',
    ogImage: `${BASE_SITE_URL}/assets/campus/14_closing_dramatic_campus.webp`,
    ogImageAlt: 'UCP Bahawalpur Institutional Heritage and Academic Founders',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': `${BASE_SITE_URL}/legacy#webpage`,
      name: 'Our Legacy & 40-Year Heritage | UCP Bahawalpur Campus',
      url: `${BASE_SITE_URL}/legacy`,
      description: 'Historical foundation, 40-year legacy of Punjab Group of Colleges (PGC), and the establishment of UCP Bahawalpur Campus.',
      isPartOf: { '@id': `${BASE_SITE_URL}/#website` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Our Legacy', item: `${BASE_SITE_URL}/legacy` }
        ]
      }
    }
  },

  'cnn-academy': {
    title: 'CNN Academy Partnership | UCP Bahawalpur Campus',
    description: 'Explore UCP collaboration with CNN Academy: journalism, digital storytelling, and media production training for students.',
    keywords: 'cnn academy ucp, journalism masterclass bahawalpur, media studies partnership ucp bahawalpur, cnn news training',
    canonicalPath: '/cnn-academy',
    ogType: 'website',
    ogImage: `${BASE_SITE_URL}/assets/campus/12_about_architecture_exterior.webp`,
    ogImageAlt: 'UCP Bahawalpur Campus and CNN Academy Partnership',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${BASE_SITE_URL}/cnn-academy#webpage`,
      name: 'CNN Academy Partnership | UCP Bahawalpur Campus',
      url: `${BASE_SITE_URL}/cnn-academy`,
      description: 'Strategic international media collaboration with CNN Academy providing journalism and broadcast training for students.',
      isPartOf: { '@id': `${BASE_SITE_URL}/#website` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'CNN Academy Partnership', item: `${BASE_SITE_URL}/cnn-academy` }
        ]
      }
    }
  },

  calendar: {
    title: 'Academic Calendar Fall 2026 | UCP Bahawalpur Campus',
    description: 'Official Fall 2026 & Spring 2027 schedules at UCP Bahawalpur: registration, class commencement, midterms, final exams, and holidays.',
    keywords: 'ucp bahawalpur academic calendar, semester dates ucp bwp, exams schedule bahawalpur, admission deadline ucp',
    canonicalPath: '/calendar',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'UCP Bahawalpur Academic Calendar and Examination Schedule',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${BASE_SITE_URL}/calendar#webpage`,
      name: 'Official Academic Calendar | UCP Bahawalpur Campus',
      url: `${BASE_SITE_URL}/calendar`,
      description: 'Official semester dates, class commencement, midterm and final examination schedules at UCP Bahawalpur Campus.',
      isPartOf: { '@id': `${BASE_SITE_URL}/#website` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Academic Calendar', item: `${BASE_SITE_URL}/calendar` }
        ]
      }
    }
  },

  'campus-facilities': {
    title: 'Campus Facilities, Library & Labs | UCP Bahawalpur',
    description: 'Explore UCP Bahawalpur Campus facilities: central digital library, GPU computing and science labs, sports grounds, and bus transport.',
    keywords: 'ucp bahawalpur campus facilities, library ucp bwp, computer labs bahawalpur, transport facility ucp bahawalpur',
    canonicalPath: '/facilities',
    ogType: 'website',
    ogImage: `${BASE_SITE_URL}/assets/facilities/library-main-large-new.jpg`,
    ogImageAlt: 'UCP Bahawalpur Modern Central Library and Study Spaces',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${BASE_SITE_URL}/facilities#webpage`,
      name: 'Campus Facilities, Library & Labs | UCP Bahawalpur',
      url: `${BASE_SITE_URL}/facilities`,
      description: 'Purpose-built facilities including computing labs, science laboratories, central library, sports grounds, and transport at UCP Bahawalpur Campus.',
      isPartOf: { '@id': `${BASE_SITE_URL}/#website` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Campus Facilities', item: `${BASE_SITE_URL}/facilities` }
        ]
      },
      mainEntity: {
        '@type': 'Place',
        name: 'UCP Bahawalpur Campus Facilities',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Constituent College, UCP Campus, Airport Road',
          addressLocality: 'Bahawalpur',
          addressRegion: 'Punjab',
          postalCode: '63100',
          addressCountry: 'PK'
        }
      }
    }
  },

  'about-us': {
    title: 'About Us — Vision & Leadership | UCP Bahawalpur',
    description: 'Learn about UCP Bahawalpur Campus: official constituent campus of University of Central Punjab, leadership, vision, and Southern Punjab impact.',
    keywords: 'about ucp bahawalpur, ucp bwp vision and mission, university leadership bahawalpur, punjab university constituent campus',
    canonicalPath: '/about',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'UCP Bahawalpur Campus Leadership and Administration',
    robots: 'index, follow',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': `${BASE_SITE_URL}/about#webpage`,
      name: 'About UCP Bahawalpur Campus',
      url: `${BASE_SITE_URL}/about`,
      description: 'Educational history, leadership, constituent campus status, and mission of UCP Bahawalpur Campus.',
      isPartOf: { '@id': `${BASE_SITE_URL}/#website` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: `${BASE_SITE_URL}/about` }
        ]
      }
    }
  },

  developer: {
    title: 'Developer & Architect — Asifa | UCP Bahawalpur',
    description: 'Developer information and secret portfolio of Asifa — Student of Artificial Intelligence at UCP Bahawalpur and portal architect.',
    keywords: 'developer, builder, asifa, ucp bahawalpur, artificial intelligence, portal architect',
    canonicalPath: '/developer',
    ogType: 'profile',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Asifa Developer & Portal Architect',
    robots: 'noindex, nofollow'
  },

  asifa: {
    title: 'Asifa — Portal Architect & AI Student | UCP Bahawalpur',
    description: 'Secret portfolio of Asifa — Student of Artificial Intelligence at UCP Bahawalpur and architect of the UCP Bahawalpur portal.',
    keywords: 'asifa, developer, builder, ucp bahawalpur, artificial intelligence, portal architect',
    canonicalPath: '/developer',
    ogType: 'profile',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Asifa Portal Architect Profile',
    robots: 'noindex, nofollow'
  },

  'not-found': {
    title: 'Page Not Found (404) | UCP Bahawalpur Campus',
    description: 'The requested page could not be found on the University of Central Punjab (UCP) Bahawalpur Campus official portal.',
    keywords: 'ucp bahawalpur, 404 page not found',
    canonicalPath: '/404',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'UCP Bahawalpur Campus',
    robots: 'noindex, nofollow',
    omitCanonical: true
  }
};
