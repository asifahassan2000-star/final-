export interface FacultyMemberData {
  id: string;
  numericId: number;
  name: string;
  designation: string;
  cardDesignation?: string;
  department: string;
  highestDegree: string;
  experienceYears?: string;
  specialization?: string;
  academicPillarBullet?: string;
  researchArea?: string;
  intro?: string;
  photoUrl: string;
  fallbackPhotoUrl: string;
  objectPosition?: string;
  imageTransform?: string;
  // Professional Profile Dossier Fields
  qualifications?: string[];
  experienceDetails?: string[];
  academicAdministration?: string[];
  researchPublications?: string[];
  certificationsTraining?: string[];
  coreTechnicalSkills?: string[];
  managementLeadershipSkills?: string[];
  achievements?: string[];
  areaOfInterest?: string[];
  programmingSkills?: string[];
  networkingSecuritySkills?: string[];
  googleScholarUrl?: string;
  researchGateUrl?: string;
  cvPdfUrl?: string;
  cvLocalPdfUrl?: string;
  honorBadge?: string;
  headerCredential?: string;
  contactPhone?: string;
  contactEmail?: string;
  secondaryEmail?: string;
  officeAddress?: string;
  publicationStats?: {
    researchPapers: number;
    bookChapters: number;
    total: number;
    note?: string;
  };
}

/**
 * Rank weight helper ensuring strict sequence:
 * 1. Professor
 * 2. Associate Professor
 * 3. Assistant Professor
 * 4. Lecturer
 */
export const getFacultyRankWeight = (designation: string): number => {
  const des = designation.toLowerCase();
  if (des.includes('associate professor') || des.includes('senior vice principal') || des.includes('vice principal')) return 2;
  if (des.includes('assistant professor')) return 3;
  if (des.includes('lecturer')) return 4;
  if (des.includes('professor')) return 1;
  return 5;
};

/**
 * Master List of UCP Bahawalpur Faculty Members
 * Sequenced strictly: Professor -> Associate Professor -> Assistant Professor -> Lecturer
 */
export const ALL_FACULTY_MEMBERS: FacultyMemberData[] = [
  // =========================================================================
  // 1. PROFESSORS
  // =========================================================================
  {
    id: 'dr-zahoor-ahmad',
    numericId: 0,
    name: 'Dr. Zahoor Ahmad',
    designation: 'Professor',
    cardDesignation: 'Professor',
    department: 'Department of Botany · UCP Constituent College, Bahawalpur',
    highestDegree: 'PhD (Crop Physiology), Post-Doctorate',
    experienceYears: '10+ Years Teaching & Research Leadership',
    specialization: 'Crop Physiology, Crop Productivity & Plant Responses to Abiotic Stresses',
    academicPillarBullet: 'Teaching & Academic Leadership · Crop & Plant Stress Research · Research Supervision & Scholarly Publication',
    researchArea: 'Physiological limitations to crop productivity; foliar application of macro-/micronutrients & trace elements; plant responses to drought, salinity, heavy metals & heat stress; germplasm screening',
    honorBadge: "World's Top 2% Scientists – 2025 & 2026",
    headerCredential: 'PhD (Crop Physiology), Post-Doctorate',
    contactPhone: '+92 300 6878455',
    contactEmail: 'zahoorahmad@ucp.edu.pk',
    secondaryEmail: 'zahoorahmadbwp@gmail.com',
    officeAddress: 'Department of Botany, University of Central Punjab, Constituent College, Yazman Road, Bahawalpur 63100, Pakistan',
    researchGateUrl: 'https://www.researchgate.net/profile/Zahoor-Ahmad-30',
    cvPdfUrl: 'https://ik.imagekit.io/Muffins/ZAHOOR%20CV-2026.pdf?updatedAt=1797068431465',
    cvLocalPdfUrl: '/assets/cv/dr-zahoor-ahmad-cv-2026.pdf',
    publicationStats: {
      researchPapers: 77,
      bookChapters: 44,
      total: 121
    },
    intro: "Dr. Zahoor Ahmad is a Professor at the Constituent College of the University of Central Punjab, Bahawalpur, recognized among the World's Top 2% Scientists for 2025 and 2026. Holding a PhD in Crop Physiology (UAF, 2015) and a Post-Doctorate from Cukurova University, Adana, Türkiye (2020), his work advances crop productivity, foliar nutrient management, and tolerance to drought, salinity, heavy metals, and heat stress, backed by 121 scholarly publications (77 papers, 44 international books) and an international academic training tour to Bangkok, Thailand (2016).",
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-12-11T062312.157.png?updatedAt=1796999197435',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-12-11T062312.157.png?updatedAt=1796999197435',
    objectPosition: 'object-top',
    areaOfInterest: [
      'Crop Physiology & Productivity',
      'Drought, Salinity, Heavy-Metal & Heat Stress',
      'Foliar Macro/Micronutrients & Trace Elements',
      'Morphological, Physiological & Biochemical Stress Tolerance',
      'Germplasm Screening & Methodologies',
      'Abiotic Stress Mitigation & Plant Nutrition'
    ],
    qualifications: [
      'Post-Doctorate — Department of Field Crops, Faculty of Agriculture, Cukurova University, Adana, Türkiye (17 January – 17 September 2020).',
      'Ph.D. in Crop Physiology — Department of Agronomy, University of Agriculture Faisalabad (UAF), Pakistan (2015). PhD Thesis: "Maize (Zea mays L.) Responses to Supplemental Foliar Applied Phosphorus Under Drought Stress".',
      'M.Sc. (Hons.) Agriculture (Agronomy / Crop Physiology) — University of Agriculture Faisalabad (UAF), Pakistan (2011). Thesis: "Response of Cotton (Gossypium hirsutum L.) to Foliar Applied Potassium Sulphate (K2SO4)".',
      'B.Sc. (Hons.) Agriculture (Agronomy / Crop Physiology) — University of Agriculture Faisalabad (UAF), Pakistan (2009).',
      'F.Sc. (Pre-Medical) — BISE Bahawalpur (2005).',
      'Matriculation (Science) — BISE Bahawalpur (2002).'
    ],
    certificationsTraining: [
      'Postdoctoral Research Fellowship — Cukurova University, Adana, Türkiye (17 January – 17 September 2020)',
      'Agriculture & Food Risk Assessment Training Tour — University of Tennessee Program in Bangkok, Thailand (24–28 October 2016)',
      'HEC Indigenous PhD Scholarship Fellow — University of Agriculture Faisalabad (September 2011 – 2015)',
      'International Academic Tours & Foreign Research Visits — Bangkok, Thailand and Adana, Türkiye',
      'MS/MPhil & Undergraduate Thesis and Practical Training Supervision'
    ],
    experienceDetails: [
      'Professor — Constituent College of the University of Central Punjab, Bahawalpur Campus (Department of Botany, Yazman Road, Bahawalpur) — 2 October 2020 to Present.',
      'Postdoctoral Researcher — Department of Field Crops, Faculty of Agriculture, Cukurova University, Adana, Türkiye — 17 January to 17 September 2020.',
      'Visiting Faculty — Department of Life Sciences (Botany), The Islamia University of Bahawalpur (IUB) — 4 October 2017 to 10 January 2020.',
      'Permanent Lecturer (Botany) — Allama Iqbal College, Bahawalpur — 15 September 2017 to 31 December 2019.',
      'International Training Tour to Bangkok, Thailand (24–28 October 2016) & Assistant Professor — Cholistan Institute of Desert Studies (CIDS), The Islamia University of Bahawalpur (19 July 2016 to 18 July 2017).',
      'Research Supervision & Foreign Academic Visits — Thesis supervision / co-supervision and training supervision at MS/MPhil and undergraduate levels, with professional training tours to Thailand and Türkiye.'
    ],
    academicAdministration: [
      'Academic & Research Leadership — Department of Botany, UCP Constituent College, Bahawalpur (2 October 2020 to Present)',
      'Core Academic Pillars: Teaching & Academic Leadership, Crop Physiology & Plant Stress Research, and Research Supervision & Scholarly Publication',
      'Completed Research Project under HEC Startup Research Grant Program (2016–2017): "Stimulating Drought Tolerance in Camelina and Canola through Supplemental Foliar Application of Selenium (Se)"',
      'Peer Reviewer for International Journals: Ecotoxicology and Environmental Safety; Silicon; Environmental Science and Pollution Research; and Polish Journal of Environmental Studies',
      'Submitted Research Proposal (2017): Pakistan Agricultural Research Council (PARC) Agricultural Linkages Programme (recorded as not approved at final stage)',
      'Postdoctoral Research Completion (2020): Cukurova University, Adana, Türkiye & International Training Tour to Bangkok, Thailand (2016)'
    ],
    coreTechnicalSkills: [
      'Crop Physiology & Plant Stress Physiology',
      'Drought, Salinity, Heavy-Metal & Heat Stress Research',
      'Foliar Nutrient Application & Plant Nutrition (Macro/Micronutrients & Trace Elements)',
      'Morphological, Physiological & Biochemical Assessment of Crop Stress Tolerance',
      'Germplasm Screening & Screening-Methodology Development',
      'Field & Wire-House Crop Productivity Enhancement'
    ],
    managementLeadershipSkills: [
      'Teaching & Academic Leadership',
      'MS/MPhil & Undergraduate Research Supervision and Training',
      'Scholarly Publication & International Peer Review',
      'International Academic Collaboration & Scientific Training'
    ],
    achievements: [
      "Listed in the World's Top 2% Scientists for 2025 and 2026.",
      'Best Paper Award 2022 — Phyton – International Journal of Experimental Botany.',
      'Outstanding Reviewer Award 2022 — Phyton – International Journal of Experimental Botany.',
      'HEC Indigenous PhD Scholarship for doctoral studies at the University of Agriculture Faisalabad (September 2011 – 2015).',
      'Completed Postdoctoral Research Fellowship at Cukurova University, Adana, Türkiye (17 January – 17 September 2020).',
      'Completed HEC Startup Research Grant Program Project (2016–2017): "Stimulating Drought Tolerance in Camelina and Canola through Supplemental Foliar Application of Selenium (Se)".',
      'International Academic Training Tour to Bangkok, Thailand (October 2016) & Postdoctoral Research Visit to Türkiye (2020).',
      '121 Total Publications (77 Peer-Reviewed Research Papers + 44 International Books).'
    ],
    researchPublications: [
      'Publication Summary: 77 Peer-Reviewed Research Papers + 44 International Books = 121 Total Publications.',
      'PhD Dissertation (2015, UAF): "Maize (Zea mays L.) Responses to Supplemental Foliar Applied Phosphorus Under Drought Stress".',
      'MSc (Hons.) Thesis (2011, UAF): "Response of Cotton (Gossypium hirsutum L.) to Foliar Applied Potassium Sulphate (K2SO4)".',
      'HEC Startup Research Grant Project (2016–2017, Completed): "Stimulating Drought Tolerance in Camelina and Canola through Supplemental Foliar Application of Selenium (Se)".',
      'Pakistan Agricultural Research Council (PARC) Agricultural Linkages Programme Proposal (Submitted 2017; not approved at the final stage).',
      'International Journal Peer Reviewer: Ecotoxicology and Environmental Safety; Silicon; Environmental Science and Pollution Research; and Polish Journal of Environmental Studies.',
      'Supervision & Global Academic Contributions: Thesis supervision / co-supervision and training supervision at MS/MPhil and undergraduate levels, with professional training tour to Bangkok, Thailand and postdoctoral visit to Türkiye.'
    ]
  },
  {
    id: 'dr-abdul-kareem',
    numericId: 2,
    name: 'Dr. Abdul Kareem Khan',
    designation: 'Professor & Head QEC',
    cardDesignation: 'Professor & Head QEC',
    department: 'Head of Quality Enhancement Cell (QEC) & Department of Physics',
    highestDegree: 'Ph.D. in Physics (Nuclear Medicine)',
    experienceYears: '24 Years',
    specialization: 'Diagnostic Radiology, Safe Handling of Radioactive Materials & Academic Quality Assurance',
    intro: 'Senior Professor and Head of Quality Enhancement Cell (QEC) at UCP Bahawalpur with 24 years of academic excellence. Pioneer in diagnostic radiology research, radiation safety governance, and university examinations management.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-12%20at%209.45.57%20PM.jpeg',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-12%20at%209.45.57%20PM.jpeg',
    objectPosition: 'object-top',
    imageTransform: 'scale-[1.25] origin-top',
    qualifications: [
      'Ph.D. in Physics (Nuclear Medicine)',
      'M.Phil in Medical & Radiation Physics',
      'M.Sc. in Physics'
    ],
    achievements: [
      'High Quality Research in Diagnostic Radiology & Nuclear Medicine',
      'Best Results Appreciation Letter from Chairman, UCP Lahore',
      'Long Service Award for Distinguished Institutional Contribution',
      'Lifetime Membership, Pakistan Nuclear Society (PNS)'
    ],
    coreTechnicalSkills: [
      'Research in Diagnostic Radiology',
      'Safe Handling and Governance of Radioactive Materials',
      'University Examinations Architecture & Oversight',
      'University Management & Quality Enhancement Cell (QEC) Leadership'
    ],
    experienceDetails: [
      'Head of Quality Enhancement Cell (QEC) — UCP Bahawalpur Campus',
      '24 Years of Teaching and Academic Research Experience in Higher Education',
      'Executive Leadership of Quality Enhancement Cell (QEC) ensuring HEC accreditation and institutional standards',
      'Supervision of Advanced Radiological and Medical Physics Research'
    ],
    academicAdministration: [
      'Head of Quality Enhancement Cell (QEC) — UCP Bahawalpur Campus',
      'Institutional Quality Assurance, Accreditation Protocols & HEC Compliance',
      'University Examinations Architecture & Academic Governance'
    ],
    managementLeadershipSkills: [
      'Institutional Quality Assurance & Accreditation Protocols',
      'Academic Administration & University Examination Governance',
      'Laboratory Safety and Radiation Protection Management'
    ]
  },

  // =========================================================================
  // 2. SENIOR LEADERSHIP / VICE PRINCIPAL
  // =========================================================================
  {
    id: 'sibghat',
    numericId: 3,
    name: 'Sibghat Sajjad',
    designation: 'Assistant Professor • Senior Vice Principal',
    cardDesignation: 'Assistant Professor',
    department: 'Campus Leadership & Academic Management',
    highestDegree: 'M.Sc. Botany, B.Ed.',
    experienceYears: '19 Years (Schools & Colleges)',
    specialization: 'Academic Leadership & Campus Management · Admissions Coordination, Student Affairs & Institutional Operations',
    academicPillarBullet: 'Academic Leadership & Campus Management · Admissions Coordination, Student Affairs & Institutional Operations',
    researchArea: 'Academic Leadership, Institutional Operations & Botanical Sciences',
    intro: 'Senior Vice Principal bringing 19 years of dedicated teaching and leadership experience across schools and colleges. Having joined Punjab College on 27 January 2012, she leads campus management, admissions coordination, student affairs, and institutional operations with academic precision.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-12-11T062331.439.png?updatedAt=1796999197363',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-12-11T062331.439.png?updatedAt=1796999197363',
    objectPosition: 'object-top',
    qualifications: [
      'M.Sc. Botany',
      'B.Ed. (Bachelor of Education)'
    ],
    experienceDetails: [
      'Senior Vice Principal — 19 Years of Experience in Schools and Colleges',
      'Date of Joining in Punjab College: 27 January 2012',
      'Academic Leadership & Campus Management across Institutional Operations',
      'Admissions Coordination & Student Affairs Administration'
    ],
    academicAdministration: [
      'Senior Vice Principal Leadership & Campus Operations',
      'Admissions Coordination & Enrollment Management',
      'Student Affairs, Discipline & Academic Support',
      'Institutional Operations & Faculty Coordination (Punjab College since 27 Jan 2012)'
    ],
    coreTechnicalSkills: [
      'Academic Leadership & Campus Management',
      'Admissions Coordination',
      'Student Affairs & Counseling',
      'Institutional Operations',
      'Botany & Pedagogical Instruction (M.Sc. Botany, B.Ed.)'
    ],
    managementLeadershipSkills: [
      'Academic Leadership & Campus Management',
      'Admissions Coordination, Student Affairs & Institutional Operations',
      '19 Years of School & College Educational Administration'
    ]
  },

  // =========================================================================
  // 3. ASSOCIATE / ASSISTANT PROFESSORS
  // =========================================================================
  {
    id: 'dr-abbas-haider',
    numericId: 5,
    name: 'Dr. M. Abbas Haider Khan',
    designation: 'Assistant Professor',
    cardDesignation: 'Assistant Professor',
    department: 'Department of Social Sciences',
    highestDegree: 'Ph.D. in History',
    experienceYears: '8 Years',
    specialization: 'scholarly research in History, Political Science, Philosophy, Sociology, Anthropology, international relations and Mass Communication.',
    academicPillarBullet: 'scholarly research in History, Political Science, Philosophy, Sociology, Anthropology, international relations and Mass Communication.',
    researchArea: 'Historical research on democracy in pakistan and globalized world',
    intro: 'Assistant Professor in Social Science with 8 years of university teaching and scholarly research in History, Political Science, Philosophy, Sociology, Anthropology, International Relations and Mass Communication.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-11-01T191154.246.png',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-11-01T191154.246.png',
    objectPosition: 'object-top',
    qualifications: [
      'Ph.D. in History',
      'M.Phil in History',
      'Master of Arts (M.A.) in History'
    ],
    experienceDetails: [
      '8 Years of University Teaching and Scholarly Research in Social Sciences',
      'Academic Instruction in History, Political Science, Philosophy, and International Relations'
    ],
    coreTechnicalSkills: [
      'Scholarly Research & University Pedagogy in Social Sciences',
      'History, Historiography & Archival Research',
      'Political Science & Sociological Inquiry',
      'International Relations & Global Affairs',
      'Philosophy & Anthropological Studies',
      'Mass Communication & Media Discourse'
    ]
  },

  // =========================================================================
  // 3. ASSISTANT PROFESSORS
  // =========================================================================
  {
    id: 'prof-uzma-zulqurnai',
    numericId: 1,
    name: 'Uzma Zulqurnain',
    designation: 'Assistant Professor',
    cardDesignation: 'Assistant Professor',
    department: 'Department of Humanities & Social Sciences',
    highestDegree: 'PhD Scholar (Education) - PhD in Progress',
    experienceYears: '27 Years',
    specialization: 'Academic Coordination, Event Management, Faculty Affairs, Institutional Operation',
    intro: 'Ms. Uzma Zulqarnain is an Assistant Professor and a PhD Scholar in Education with 27 years of rich academic and administrative experience. She efficiently manages university-wide events, faculty affairs, and academic operations. Known for her exceptional organizational skills and dedication, she plays a pivotal role in ensuring smooth academic and institutional excellence.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20(40).png',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/image%20(40).png',
    objectPosition: 'object-center',
    imageTransform: 'scale-[1.28] origin-center',
    qualifications: [
      'PhD Scholar (Education) - PhD in Progress',
      'M.Phil Educational Training',
      'M.Ed',
      'M.Sc Zoology'
    ],
    experienceDetails: [
      '27 Years of Rich Academic and Administrative Experience',
      'Managing University-Wide Events, Faculty Affairs, and Academic Operations',
      'Ensuring Smooth Academic and Institutional Excellence'
    ],
    academicAdministration: [
      'Academic Coordination & University-Wide Event Management',
      'Faculty Affairs & Academic Operations Leadership',
      'Institutional Excellence & Program Execution'
    ],
    coreTechnicalSkills: [
      'Academic Coordination',
      'Event Management',
      'Faculty Affairs',
      'Institutional Operation'
    ],
    managementLeadershipSkills: [
      'Academic Coordination',
      'Event Management',
      'Faculty Affairs',
      'Institutional Operation'
    ],
    areaOfInterest: [
      'Academic Coordination',
      'Event Management',
      'Faculty Affairs',
      'Institutional Operation'
    ]
  },
  {
    id: 'prof-abeer-aslam',
    numericId: 12,
    name: 'Abeer Aslam',
    designation: 'Assistant Professor',
    department: 'Department of English & Humanities',
    highestDegree: 'PhD Scholar English Linguistics (contd)',
    experienceYears: '15+ Years',
    specialization: 'Applied Linguistics, English Pedagogy, Reading, Academic Writing & Web-Based Research',
    intro: 'And language and literature at UCP, currently PhD scholar in linguistics. Professional experience 15+. Specialized in university-level English teaching, functional English communication skills, reading comprehension, essay structuring, and advanced linguistic studies.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-10-31T212003.914.png?updatedAt=1793463609763',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-10-31T212003.914.png?updatedAt=1793463609763',
    objectPosition: 'object-top',
    qualifications: [
      'PhD Scholar English Linguistics (contd)',
      'M.Phil in English Linguistics',
      'M.A in English Language Teaching',
      'Diploma in Phonetics and Phonology',
      'M.A in English Literature',
      'B.Ed'
    ],
    experienceDetails: [
      '9+ Years of Teaching Experience as Faculty in English at UCP Bahawalpur Campus',
      '5+ Years Instruction in Functional English, Communication Skills, and Advanced Linguistic Studies',
      '15+ Years in Student Mentoring in Scholarly Reading, Essay Structuring, and Professional Communication'
    ],
    academicAdministration: [
      '9+ Years of Teaching Experience as Faculty in English at UCP Bahawalpur Campus',
      '5+ Years Instruction in Functional English, Communication Skills, and Advanced Linguistic Studies',
      '15+ Years in Student Mentoring in Scholarly Reading, Essay Structuring, and Professional Communication'
    ],
    coreTechnicalSkills: [
      'University-Level English Language Teaching',
      'Applied Linguistics & Phonetics',
      'Academic Reading & Analytical Rhetoric',
      'Professional Academic Writing & Research Documentation',
      'Web-Based Research & Digital Information Literacy'
    ],
    areaOfInterest: [
      'Teaching & Pedagogy',
      'Reading & Literary Appreciation',
      'Writing & Technical Composition',
      'Web Browsing & Digital Information Literacy'
    ]
  },
  {
    id: 'dr-mushtaq',
    numericId: 6,
    name: 'Dr. Mushtaq Ahmad',
    designation: 'Assistant Professor • Entry Test Specialist',
    cardDesignation: 'Assistant Professor',
    department: 'Department of Mathematics & Quantitative Sciences',
    highestDegree: 'Ph.D. in Mathematics',
    experienceYears: '20 Years',
    specialization: 'Applied Mathematics, Entry Test Pedagogy, Calculus & Quantitative Problem Solving',
    intro: 'Distinguished mathematician and premier Entry Test Specialist with 20 years of higher education teaching excellence. Author of 2 peer-reviewed mathematical research publications and legendary mentor for competitive entrance exams across Punjab.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-09%20at%201.11.15%20AM.jpeg',
    fallbackPhotoUrl: '/assets/faculty/dr-mushtaq.jpg',
    objectPosition: 'object-top',
    qualifications: [
      'Ph.D. in Mathematics',
      'M.Phil in Applied Mathematics',
      'M.Sc. in Mathematics'
    ],
    experienceDetails: [
      '20 Years of University-Level Teaching, Academic Mentorship, and Advanced Mathematics Pedagogy',
      'Premier Entry Test Specialist for ECAT, MDCAT, NTS, and University Quantitative Examinations'
    ],
    researchPublications: [
      '2 Peer-Reviewed High-Impact Research Publications in Applied Mathematics & Analytical Optimization'
    ],
    achievements: [
      'Renowned Entry Test Specialist with extensive record of successful student admissions across Pakistan',
      '20 Years of Dedicated Scholarly Service at University of Central Punjab and Punjab Group of Colleges',
      'Publication of Mathematical Analysis Research in Recognized Academic Journals'
    ],
    coreTechnicalSkills: [
      'Advanced Differential & Integral Calculus',
      'Entry Test Specialization & Speed Analytics',
      'Linear Algebra & Numerical Computing',
      'Mathematical Modeling & Optimization',
      'Quantitative Reasoning & Standardized Test Architecture'
    ]
  },
  {
    id: 'dr-abdul-raouf',
    numericId: 7,
    name: 'Dr. Abdul Raouf Malik',
    designation: 'Assistant Professor',
    department: 'Department of Physics & Biomedical Sciences',
    highestDegree: 'Ph.D. in Medical Physics',
    experienceYears: '15 Years',
    specialization: 'Medical Physics, Biomedical Applications, Materials Characterization, Nanoparticles Synthesis & Cancer Diagnosis',
    intro: 'Assistant Professor with PhD in Medical Physics and MPhil in Biomedical Physics with 15 years of higher education experience. Recipient of prestigious national research honors including the HEC IRSIP Award, focusing on cutting-edge nanotechnology and oncology diagnosis.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-27%20at%2010.28.06%20PM.png',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-27%20at%2010.28.06%20PM.png',
    objectPosition: 'object-top',
    imageTransform: 'scale-[1.25] origin-top',
    qualifications: [
      'Ph.D. in Medical Physics',
      'M.Phil in Biomedical Physics',
      'M.Sc. in Physics'
    ],
    achievements: [
      'Long Service Award for Exemplary Academic and Institutional Commitment',
      'HEC Award under International Research Support Initiative Program (IRSIP)'
    ],
    coreTechnicalSkills: [
      'Information Technology (IT) in Physical Sciences',
      'Materials Characterization (XRD, SEM, TEM, UV-Vis, FTIR Spectrometry)',
      'Nanoparticles Chemical & Biological Synthesis',
      'Cancer Diagnosis Biomarkers & Biomedical Applications'
    ],
    experienceDetails: [
      '15 Years of University Teaching and Advanced Physics Laboratory Supervision',
      'Directing graduate-level research investigations into biomedical nanoparticles and oncology detection'
    ],
    managementLeadershipSkills: [
      'Advanced Scientific Laboratory Administration',
      'Research Grant Preparation and Technical Documentation',
      'Student Research Thesis Mentorship'
    ]
  },
  {
    id: 'dr-m-tahir',
    numericId: 8,
    name: 'Dr. Muhammad Tahir Akbar',
    designation: 'Assistant Professor',
    department: 'Department of Islamic Studies',
    highestDegree: 'Ph.D. in Islamic Studies (Specialization: Quran & Tafseer)',
    experienceYears: '12 Years in Teaching (06 Years BS Classes)',
    specialization: 'Quran & Tafseer, Islamic Jurisprudence & Contemporary Islamic Thought',
    intro: 'Assistant Professor of Islamic Studies with 12 years of university teaching experience, including 6 years leading BS classes. Specialized in Quran & Tafseer.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20(39).png',
    fallbackPhotoUrl: '/images/pT1Mdp1_image-39.jpg',
    objectPosition: 'object-top',
    qualifications: [
      'Ph.D. in Islamic Studies with Specialization in Quran & Tafseer',
      'M.Phil in Islamic Studies',
      'Master of Arts (M.A.) in Islamic Studies'
    ],
    experienceDetails: [
      '12 Years in Teaching (06 Years BS Classes)',
      'University Teaching and Curricular Instruction in Quran & Tafseer'
    ],
    coreTechnicalSkills: [
      'Quran & Tafseer Exegesis',
      'Islamic Research Methodologies',
      'Academic Teaching & Mentorship'
    ]
  },
  {
    id: 'prof-khizer-hayat',
    numericId: 9,
    name: 'Khizer Hayat',
    designation: 'Assistant Professor — Commerce & Business Studies',
    cardDesignation: 'Assistant Professor',
    department: 'Faculty of Management Sciences (Commerce & Business Studies)',
    highestDegree: 'Ph.D. Scholar (Commerce) • M.Phil Management Sciences (Finance)',
    experienceYears: 'Over 25 Years',
    specialization: 'Accounting, Corporate Finance, Strategic Marketing & Commerce',
    intro: 'Accomplished Commerce & Business Studies educator with over 25 years of distinguished teaching tenure, academic administration, and sports leadership at UCP and PGC Bahawalpur. Two-time recipient of the Chief Minister Punjab Best Teacher Cash Prize.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-14%20at%208.11.53%20AM.jpeg',
    fallbackPhotoUrl: '/assets/faculty/prof-khizer-hayat.jpg',
    objectPosition: 'object-top',
    qualifications: [
      'Ph.D. Scholar in Commerce',
      'M.Phil in Management Sciences (Finance)',
      'Master of Commerce (M.Com / B.Com Honors)'
    ],
    areaOfInterest: [
      'Accounting',
      'Finance',
      'Marketing'
    ],
    achievements: [
      'Received Marketing & Business Gala, 2024 Supervision Certificate from Director Admin, UCP & PGC Bahawalpur',
      'Received Long Service Award from Director Admin, UCP & PGC Bahawalpur',
      'Received Shield from Director Campus UCP for organizing Sports Festival Summer 2k19',
      'Received Shield from Director Campus UCP & PGC Bahawalpur for organizing Technology Education Expo, 2019',
      'Received Shield from Chairman Department of Management Sciences, The Islamia University of Bahawalpur by performing as Panel Analyst, Young Entrepreneur Summit (YES) 2k18',
      'Received Cash Prize (Best Teacher) given by the Chief Minister Punjab (2011)',
      'Received Cash Prize (Best Teacher) given by the Chief Minister Punjab (2012)',
      'Won Inter-College Cricket Tournament Championship (2000)'
    ],
    experienceDetails: [
      'Over 25 Years of Higher Education Teaching in Commerce, Accounting, and Finance',
      'Patron and Chief Organizer for student business galas, technology expos, and athletic tournaments',
      'Mentorship of hundreds of finance and accounting graduates across corporate and banking careers'
    ],
    coreTechnicalSkills: [
      'Financial Accounting & Advanced Cost Accounting',
      'Corporate Finance & Portfolio Management',
      'Marketing Principles & Business Strategy',
      'Event Planning, Sports Organization & Student Leadership'
    ]
  },
  {
    id: 'prof-ali-shan',
    numericId: 10,
    name: 'Rao Ali Shan',
    designation: 'Assistant Professor',
    department: 'Department of Computer Science & Artificial Intelligence',
    highestDegree: 'Ph.D. in Artificial Intelligence (AI) — Lincoln University Malaysia, 2022 (CGPA: 3.73)',
    experienceYears: '18 Years',
    specialization: 'Artificial Intelligence, Healthcare IoT Systems, Explainable AI (XAI) & Embedded Intelligent Systems',
    intro: 'Accomplished AI researcher and Assistant Professor with 18 years of university teaching, research, and department management experience. Holds a Ph.D. in Artificial Intelligence from Lincoln University Malaysia (CGPA 3.73).',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-14%20at%208.12.50%20AM.jpeg',
    fallbackPhotoUrl: '/assets/faculty/prof-ali-shan.jpg',
    objectPosition: 'object-top',
    qualifications: [
      'Ph.D. in Artificial Intelligence (AI) — Lincoln University Malaysia, 2022 (CGPA: 3.73)',
      'MS in Computer Science — University of Sargodha, 2014–2016 (CGPA: 3.68)',
      'B.Ed. — University of Sindh, 2009–2011 (Grade: B)',
      'BS in Computer Engineering — COMSATS University, 2004–2008 (CGPA: 3.34)',
      'HSSC (Pre-Engineering) — MTB Sadiqabad, 2002–2004 (Percentage: 68%)',
      'SSC (Science) — FFC Model School, 2000–2002 (Percentage: 78%)'
    ],
    achievements: [
      'Gold Medal in 2nd Semester COMSATS',
      'Served as President of the IEEE Committee at COMSATS University',
      'Participated in an IEEE Conference in Islamabad',
      'Participated in a Microsoft Conference at PC Karachi',
      'Served as Captain of the Cricket Team at COMSATS University',
      'Served as Wing Proctor of Boys Hostel (M.A. Jinnah Hall), COMSATS',
      'Served as Mess In-Charge of M.A. Jinnah Hall, managing hostel mess operations for approximately 300 students',
      'Served as an Executive Member of the Cultural and Dramatic Society at COMSATS University'
    ],
    coreTechnicalSkills: [
      'Artificial Intelligence (AI)',
      'Computer Science & IT',
      'Healthcare IoT Systems',
      'System Architecture',
      'Explainable AI (XAI)',
      'Embedded Intelligent Systems',
      'Real-Time Data Processing',
      'Wearable Computing & Smart Sensors',
      'Multi-Modal Sensor Fusion',
      'Cloud & Edge Computing'
    ],
    programmingSkills: [
      'Python',
      'C/C++',
      'Java',
      'Assembly',
      'SQL',
      'PHP',
      'WordPress',
      'TensorFlow Lite'
    ],
    managementLeadershipSkills: [
      'University-Level Teaching',
      'Academic Program Management',
      'Department Leadership',
      'Student Academic Advising',
      'Career Guidance',
      'Student Support & University Access Programs',
      'Seminar & Workshop Organization',
      'Examination Management',
      'Faculty/Teacher Portal Management',
      'Event Organization',
      'Academic Administration'
    ],
    networkingSecuritySkills: [
      'Computer Networking',
      'CCNA',
      'Cyber Security',
      'Raspberry Pi',
      'Arduino',
      'ESP32',
      'IoT Sensors'
    ],
    experienceDetails: [
      '18 Years of Higher Education Teaching, Research, and Department Leadership',
      'Supervision of Senior Capstone Engineering and Deep Learning Systems Projects'
    ]
  },
  {
    id: 'prof-sana-cheema',
    numericId: 22,
    name: 'Sana Cheema',
    designation: 'Assistant Professor',
    cardDesignation: 'Assistant Professor',
    department: 'Department of Computer Science & Artificial Intelligence',
    highestDegree: 'Ph.D. in Computer Science',
    experienceYears: '6+ Years (Teaching, R&D & Senior Machine Learning)',
    specialization: 'Machine Learning, Deep Learning, Computer Vision, Generative AI & AI Automation',
    researchArea: 'Machine Learning, Deep Learning, Computer Vision & Generative AI',
    intro: 'Assistant Professor holding a Ph.D. in Computer Science with 6+ years of experience in Teaching, Research & Development (R&D), and Senior Machine Learning. Specializes in Python, Machine Learning, Deep Learning, Computer Vision, Generative AI, AI Automation, Power BI analytics, and digital technologies.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-11-26T072835.985.png',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-11-26T072835.985.png',
    objectPosition: 'object-top',
    qualifications: [
      'Ph.D. in Computer Science'
    ],
    experienceDetails: [
      '6+ Years in Teaching, Research and Development (R&D), and Senior Machine Learning',
      'Assistant Professor in Computer Science, University of Central Punjab (UCP) Bahawalpur Campus',
      'Senior Machine Learning engineering, AI automation workflows, and applied computer vision research'
    ],
    programmingSkills: [
      'Python',
      'WordPress'
    ],
    coreTechnicalSkills: [
      'Python',
      'Machine Learning',
      'AI Automation',
      'Computer Vision',
      'Generative AI',
      'Deep Learning',
      'Research & Development (R&D)',
      'SEO and WordPress',
      'Office Automation',
      'Power BI'
    ]
  },

  // =========================================================================
  // 4. LECTURERS
  // =========================================================================
  {
    id: 'prof-malik-allah-rakha',
    numericId: 18,
    name: 'Malik Allah Rakha',
    designation: 'Lecturer',
    department: 'Faculty of Science & Technology • Department of Mathematics',
    highestDegree: 'M.Phil in Mathematics',
    experienceYears: '10 Years',
    specialization: 'Applied Mathematics, Advanced Calculus, Linear Algebra & Analytical Problem Solving',
    intro: 'Dedicated Mathematics Lecturer with 10 years of academic teaching and pedagogical experience at UCP Bahawalpur. Specializing in pure and applied mathematics, calculus, and mathematical modeling, committed to nurturing rigorous analytical thought and academic excellence.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-15%20at%2010.47.55%20PM.jpeg',
    fallbackPhotoUrl: '/assets/faculty/prof-malik-allah-rakha.jpg',
    objectPosition: 'object-top',
    qualifications: [
      'M.Phil in Mathematics',
      'M.Sc. in Mathematics',
      'B.Sc. (Mathematics & Physics)'
    ],
    experienceDetails: [
      '10 Years of Mathematics Teaching Experience at Higher Education & Intermediate Levels',
      'Instruction in Advanced Calculus, Multivariable Analysis, and Linear Algebra',
      'Undergraduate Academic Mentorship and Quantitative Reasoning Preparation',
      'Curriculum Delivery for Science, Computing & Engineering Mathematics Courses'
    ],
    coreTechnicalSkills: [
      'Advanced Differential & Integral Calculus',
      'Linear Algebra & Matrix Analysis',
      'Mathematical Modeling & Numerical Techniques',
      'Analytical Thinking & Quantitative Problem Solving',
      'Higher Education Pedagogy & Mentorship'
    ],
    areaOfInterest: [
      'Applied Mathematics',
      'Mathematical Physics',
      'Calculus & Analytical Geometry',
      'Higher Education Curriculum Instruction'
    ]
  },
  {
    id: 'prof-aliya-batool',
    numericId: 16,
    name: 'Aliya Batool',
    designation: 'Lecturer',
    department: 'Department of Computer Science & Information Technology',
    highestDegree: 'Ph.D. Scholar (Computer Science / IT)',
    experienceYears: '7+ Years',
    specialization: 'Computing, Information Technology, Artificial Intelligence & Programming',
    intro: 'Dedicated Computer Science / IT Lecturer with 7+ years of teaching experience in higher education. Experienced in Computing, Information Technology, Artificial Intelligence, Programming, and emerging technologies, with strong expertise in student mentoring, research, and interactive practical learning.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-05%20at%202.39.09%20AM%20(2).jpeg',
    fallbackPhotoUrl: '/images/zVHGmSrW_Whats-App-Image-2026-10-05-at-2-39-09-AM-2.jpg',
    objectPosition: 'object-[center_12%]',
    qualifications: [
      'Ph.D. Scholar in Computer Science / Information Technology',
      'MS in Computer Science / Information Technology',
      'BS in Computer Science / Information Technology'
    ],
    experienceDetails: [
      '7+ Years of Teaching Experience in Higher Education',
      'Teaching Computer Science, Computing, IT, Artificial Intelligence, and Programming',
      'Curriculum and lesson planning for undergraduate programs',
      'Student mentoring, assessment, and academic guidance',
      'Development and delivery of practical and technology-based learning activities'
    ],
    academicAdministration: [
      'Academic Administration & Coordination Management',
      'Planning and coordination of examinations',
      'Preparation and management of examination schedules',
      'Coordination with faculty, students, and administration',
      'Maintenance of examination records and documentation',
      'Monitoring examination procedures and academic regulations',
      'Result preparation, verification, and record management',
      'Ensuring smooth and transparent examination processes',
      'Handling examination-related student and faculty queries'
    ],
    researchPublications: [
      'Research publications available on Google Scholar',
      'Academic research and research writing experience',
      'Research interests in Artificial Intelligence, Computing, Information Technology, and Emerging Technologies',
      'Literature review, technical documentation, data analysis, and academic publication development'
    ],
    certificationsTraining: [
      '10+ Professional Trainings & Certificates',
      'Certifications and training in Computing, IT, Artificial Intelligence, Teaching & Learning, Educational Technology, and Professional Development',
      'Participation in workshops, seminars, training programs, and academic development activities',
      'Continuous professional development and technology upskilling'
    ],
    coreTechnicalSkills: [
      'Computer Science & Computing',
      'Information Technology (IT)',
      'Artificial Intelligence (AI)',
      'Python Programming',
      'Programming Fundamentals',
      'Digital & Educational Technologies',
      'Research & Academic Writing',
      'Microsoft Office & Digital Tools'
    ],
    managementLeadershipSkills: [
      'Academic & Classroom Management',
      'Examination Management',
      'Team Leadership & Coordination',
      'Event Planning & Management',
      'Project Management',
      'Student Affairs & Mentoring',
      'Faculty & Administrative Coordination',
      'Communication & Presentation',
      'Problem Solving & Decision Making',
      'Time & Resource Management',
      'Academic Activity Planning',
      'Performance Monitoring & Evaluation'
    ]
  },
  {
    id: 'prof-iqra-shabbir',
    numericId: 15,
    name: 'Iqra Shabbir',
    designation: 'Lecturer',
    department: 'Faculty of Management Sciences • Department of Economics',
    highestDegree: 'M.Phil in Economics',
    experienceYears: '8+ Years',
    specialization: 'Applied Economics, Econometrics, Quantitative Microeconomics & Macroeconomic Analysis',
    intro: 'Dedicated Economics Lecturer at UCP Bahawalpur holding an M.Phil in Economics with 8+ years of higher education teaching experience. Committed to instructing macro and micro-economic theories, financial economics, and quantitative data analysis.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20(21).png',
    fallbackPhotoUrl: '/assets/faculty/prof-iqra-shabbir.jpg',
    objectPosition: 'object-top',
    qualifications: [
      'M.Phil in Economics',
      'M.Sc. in Economics',
      'B.Sc. in Economics'
    ],
    experienceDetails: [
      '8+ Years of Academic Economics Teaching and Research Guidance',
      'Instruction in Principles of Economics, Quantitative Econometrics, and Managerial Economics',
      'Student Mentorship in Applied Economic Studies and Quantitative Modeling'
    ],
    coreTechnicalSkills: [
      'Economic Analysis & Financial Forecasting',
      'Econometric Modeling & Quantitative Analytics',
      'Macro & Microeconomic Curriculum Instruction',
      'Statistical Data Processing'
    ],
    areaOfInterest: [
      'Development Economics',
      'Financial Econometrics',
      'Applied Microeconomics',
      'Economic Policy & Pedagogy'
    ]
  },
  {
    id: 'prof-usman-kazmi',
    numericId: 11,
    name: 'Syed M. Usman Ali Kazmi',
    designation: 'Lecturer',
    department: 'Department of Computer Science & Information Technology',
    highestDegree: 'MSCS (Master of Science in Computer Science)',
    experienceYears: '12+ Years',
    specialization: 'Computer Science, Systems Operations, CMS Leadership & Project Management',
    intro: 'Lecturer holding an MSCS with comprehensive academic teaching, institutional project management, and campus CMS administrative leadership across premier educational institutions.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20(28).png',
    fallbackPhotoUrl: '/assets/faculty/prof-usman-kazmi.jpg',
    objectPosition: 'object-top',
    qualifications: [
      'MSCS — Master of Science in Computer Science (Last Degree)',
      'BS in Computer Science / Information Technology'
    ],
    experienceDetails: [
      '2014 to Present: Punjab Group of Colleges (PGC) — CMS Officer & Lecturer (2014–2020 as CMS Officer & Lecturer; 2020 to Present as Lecturer)',
      '2 Years Experience as Project Manager at "Govt. Degree College for Women" Dubai Mahal Road, Bahawalpur',
      '2 Years Experience as Lecturer at Dera Nawab Degree College'
    ],
    coreTechnicalSkills: [
      'Computer Science Pedagogy & Practical Labs',
      'CMS (Campus Management System) Administration',
      'Academic Project Management & Institutional Coordination',
      'Student Mentorship & Information Technology Leadership'
    ]
  },
  {
    id: 'prof-humra-owj',
    numericId: 14,
    name: 'Humra Owj',
    designation: 'Lecturer',
    department: 'Department of Information Technology & Computer Science',
    highestDegree: 'MS in Information Technology • BS in Information Technology',
    experienceYears: '3 Years (2 Yrs Lecturer UCP, 1 Yr TA IUB)',
    specialization: 'Programming (C++, Java, Python), Web Development, SQL Databases & Graphic Designing',
    intro: 'Dynamic Information Technology lecturer at UCP Bahawalpur with MS and BS in IT. Combines hands-on software development, relational database engineering, and digital graphic design in undergraduate computing education.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-14%20at%208.13.35%20AM.jpeg',
    fallbackPhotoUrl: '/assets/faculty/prof-humra-owj.jpg',
    objectPosition: 'object-top',
    qualifications: [
      'MS in Information Technology (MS IT)',
      'BS in Information Technology (BS IT)'
    ],
    experienceDetails: [
      '2 Years as Lecturer in IT at University of Central Punjab (UCP) Bahawalpur',
      '1 Year as Teaching Assistant (TA) at The Islamia University of Bahawalpur (IUB)'
    ],
    coreTechnicalSkills: [
      'Programming Languages: C++, Java, Python',
      'Web Development (Full-Stack, Responsive Design)',
      'Database Architecture & SQL Queries',
      'Microsoft Office & Digital Productivity Tools',
      'Graphic Designing & Digital Media Creation'
    ],
    programmingSkills: [
      'C++',
      'Java',
      'Python',
      'SQL',
      'HTML5 / CSS3 / JavaScript'
    ],
    managementLeadershipSkills: [
      'Laboratory Class Instruction',
      'Practical Project Supervision',
      'Technology Demonstration & Tutoring'
    ]
  },
  {
    id: 'prof-huzaira-akmal',
    numericId: 17,
    name: 'Huzaira Akmal',
    designation: 'Lecturer',
    department: 'Department of English & Humanities',
    highestDegree: 'M. Phil English',
    experienceYears: '3 Years',
    specialization: 'English Language, Literature & Communication Skills',
    intro: 'Dedicated English Lecturer at UCP Bahawalpur holding an M.Phil in English with 3 years of academic teaching experience.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-14%20at%208.11.35%20AM.jpeg',
    fallbackPhotoUrl: '/assets/faculty/prof-huzaira-akram.jpg',
    objectPosition: 'object-top',
    qualifications: [
      'M. Phil English',
      'BS / M.A. in English'
    ],
    experienceDetails: [
      '3 Years of Teaching Experience',
      'English Lecturer in UCP (University of Central Punjab) Bahawalpur'
    ],
    coreTechnicalSkills: [
      'English Language Teaching & Pedagogy',
      'Academic Writing & Communication Skills',
      'Literary Analysis & Reading Comprehension'
    ]
  },
  {
    id: 'prof-hafiz-muhammad-farjad',
    numericId: 19,
    name: 'Hafiz Muhammad Farjad',
    designation: 'Lecturer',
    cardDesignation: 'Lecturer',
    department: 'Faculty of Management Studies (FOMS)',
    highestDegree: 'MS in Computer Science (Computer Vision)',
    experienceYears: '7+ Years',
    specialization: 'Computer Vision & Medical Image Processing',
    intro: 'Accomplished Computer Science Lecturer at UCP Bahawalpur with over 7 years of teaching and research experience. Specializes in Computer Vision, Medical Image Processing, Machine Learning, and core software engineering disciplines.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-26%20at%209.11.00%20PM.jpeg',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-26%20at%209.11.00%20PM.jpeg',
    objectPosition: 'object-top',
    qualifications: [
      'MS in Computer Science (Major: Computer Vision) – Institute of Southern Punjab'
    ],
    experienceDetails: [
      'Visiting Lecturer, University of Central Punjab (UCP) Bahawalpur Campus (2024 – Present)',
      'Visiting Lecturer, The Islamia University of Bahawalpur (2021 – Present)',
      'Lecturer in Computer Science, Punjab Group of Colleges (PGC) Bahawalpur (2017 – 2021)'
    ],
    coreTechnicalSkills: [
      'Operating Systems',
      'Data Structures & Algorithms',
      'Software Engineering',
      'Programming for AI',
      'Formal Methods in Software Engineering',
      'Enterprise Systems',
      'Information Systems & Modern World'
    ],
    programmingSkills: [
      'Python Programming Language',
      'Java Programming Language',
      'Object Oriented Programming (OOP)',
      'Advanced Object Oriented Programming'
    ],
    areaOfInterest: [
      'Image Processing Using Medical Image Data',
      'Computer Vision',
      'Artificial Intelligence',
      'Machine Learning in Healthcare'
    ],
    researchPublications: [
      'Role of Machine Vision for Identification of Kidney Stones Using Multi-Features Analysis'
    ]
  },
  {
    id: 'mr-moeen-akhtar-khan',
    numericId: 18,
    name: 'Moeen Akhtar Khan',
    designation: 'Lecturer',
    cardDesignation: 'Lecturer',
    department: 'Department of English & Humanities',
    highestDegree: 'M.A (M.Ed), English',
    experienceYears: '18 Years',
    specialization: 'ELT (English Language Teaching) & Early Education Pedagogy',
    intro: 'Accomplished English Lecturer at UCP Bahawalpur with 18 years of teaching experience, recognized with the Long Service Award and Best Teaching Award, specializing in ELT and research on early education in Pakistan.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-10-24T141008.182.png',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-10-24T141008.182.png',
    objectPosition: 'object-top',
    qualifications: [
      'M.A. in English',
      'M.Ed (Master of Education)'
    ],
    experienceDetails: [
      '18 Years of Teaching Experience',
      'ELT (English Language Teaching) Experience',
      'Lecturer in English, University of Central Punjab (UCP) Bahawalpur'
    ],
    achievements: [
      'Long Service Award',
      "Best Teacher's Award"
    ],
    researchPublications: [
      'Research Work on Problem of Early Education in Pakistan'
    ],
    coreTechnicalSkills: [
      'ELT (English Language Teaching)',
      'Pedagogical Delivery & Teaching Methodology',
      'Research on Problem of Early Education in Pakistan',
      'Language Proficiency & Communication Skills'
    ]
  },
  {
    id: 'mr-ikram-ul-haq-aarbi',
    numericId: 19,
    name: 'Ikram Ul Haq Aarbi',
    designation: 'Lecturer',
    cardDesignation: 'Lecturer',
    department: 'Department of English & Humanities',
    highestDegree: 'M.A (English) • M.A (TEFL)',
    experienceYears: '24 Years',
    specialization: 'English Language Teaching (ELT) & TEFL',
    intro: 'Accomplished Lecturer in English at UCP Bahawalpur with 24 years of teaching experience, holding dual Master’s degrees in English and TEFL along with a Postgraduate Diploma in ELT and French certification.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-10-28T114145.181.png',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-10-28T114145.181.png',
    objectPosition: 'object-top',
    qualifications: [
      'M.A (English) IUB',
      'M.A (TEFL) AIOU ISLAMABAD',
      'PGD ELT University of the Punjab Lahore',
      'Certificate in French, NUML Islamabad'
    ],
    experienceDetails: [
      '24 Yrs of teaching experience',
      'Lecturer in English, University of Central Punjab (UCP) Bahawalpur',
      'Pedagogy in English Literature, TEFL Methodology, and Applied Language Skills'
    ],
    areaOfInterest: [
      'Teaching English as a Foreign Language (TEFL)',
      'English Language Teaching (ELT)',
      'Applied Linguistics & Pedagogical Grammar',
      'French Language Communication'
    ],
    coreTechnicalSkills: [
      'TEFL & ELT Pedagogical Methodologies',
      'English Language & Literature Instruction',
      'Grammar, Syntax & Phonetics Training',
      'French Language Competency',
      'Academic Evaluation & Student Mentorship'
    ]
  },
  {
    id: 'prof-alina-asif',
    numericId: 20,
    name: 'Alina Asif',
    designation: 'Lecturer',
    cardDesignation: 'Lecturer',
    department: 'Department of Computer Science & Information Technology',
    highestDegree: 'MBA (Finance) • BSIT (Honours)',
    experienceYears: '8 Years',
    specialization: 'Computer Science & IT Education, Object-Oriented Analysis & Design (OOAD), Web Designing & Academic Leadership',
    intro: 'Accomplished Computer Science & IT Lecturer at UCP Bahawalpur with 8 years of teaching, faculty training, and academic leadership experience. Holds an MBA (Finance) and BSIT (Honours), with expertise in Object-Oriented Analysis and Design (OOAD), Web Designing, examination administration, and computer laboratory management.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-12-10T061920.904.png',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-12-10T061920.904.png',
    objectPosition: 'object-top',
    qualifications: [
      'MBA (Finance) — Master of Business Administration',
      'BSIT (Honours) — Bachelor of Science in Information Technology'
    ],
    achievements: [
      'Successfully completed a two-day professional workshop on Object-Oriented Analysis and Design (OOAD) at The Islamia University of Bahawalpur.',
      'Completed specialized training in Web Designing from The Islamia University of Bahawalpur.',
      'Represented Punjab College for Women as a teacher at the South Punjab Science Fair 2014, securing a Good Position.',
      'Participated in the Bahawalpur Science Fair 2013, representing Punjab College for Women.',
      'Completed professional development training in Active Learning and Effective Teaching Strategies at Beaconhouse School System.'
    ],
    experienceDetails: [
      '8 Years of Teaching, Academic Administration, and Institutional Leadership Experience',
      'Lecturer, University of Central Punjab (UCP) Bahawalpur Campus',
      'Delivered IT and Computer Science instruction to students from Grade III to Grade IX at Beaconhouse School System.',
      "Taught Computer Science and related subjects at Intermediate, Commerce, and Bachelor's levels at Punjab College for Women.",
      'Designed and implemented effective teaching strategies to enhance student engagement and learning outcomes.',
      'Supervised student IT projects and encouraged participation in academic and extracurricular competitions.',
      'Conducted IT skills development and training sessions for fellow teachers.'
    ],
    academicAdministration: [
      'Served as Head of Discipline, overseeing student discipline and institutional responsibilities.',
      'Served as Controller of Examinations, managing examination-related activities and coordination.',
      'Worked as Project Manager of Extracurricular Activities, planning and supervising student events and activities.',
      'Managed computer laboratory operations, equipment maintenance, and laboratory resources.',
      'Coordinated academic activities and supported institutional functions and student development initiatives.'
    ],
    coreTechnicalSkills: [
      'Computer Science & IT Education',
      'Object-Oriented Analysis & Design',
      'Web Designing',
      'Teaching & Learning Methodologies',
      'Faculty Training & Professional Development',
      'Academic Administration & Coordination',
      'Examination Management',
      'Student Project Supervision',
      'Computer Laboratory Management',
      'Educational Leadership & Institutional Management',
      'Student Engagement & Activity Coordination'
    ]
  },
  {
    id: 'prof-akkasha-latif',
    numericId: 21,
    name: 'Akkasha Latif',
    designation: 'Lecturer',
    cardDesignation: 'Lecturer',
    department: 'Department of Computer Science & Artificial Intelligence',
    highestDegree: 'Ph.D. Scholar (Artificial Intelligence) • MSAI',
    experienceYears: '3+ Years',
    specialization: 'Artificial Intelligence, Machine Learning, Deep Learning, LLMs, Data Science & Web Development',
    researchArea: 'Forensic Radiology, Medical Image Processing, Deep Learning, Computer Vision & Explainable Edge AI',
    intro: 'Dedicated Lecturer and Artificial Intelligence researcher pursuing a Ph.D. in Artificial Intelligence after completing her MS in Artificial Intelligence (MSAI). Combines higher education teaching experience at The Islamia University of Bahawalpur (IUB) and The Government Sadiq College Women University (GSCWU) with 19 peer-reviewed journal and conference publications in Deep Learning, Forensic Radiology, Medical Imaging, Explainable AI, and Large Language Models.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-11-21%20at%2011.24.08%20PM.png',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-11-21%20at%2011.24.08%20PM.png',
    objectPosition: 'object-top',
    googleScholarUrl: 'https://scholar.google.com/citations?user=cXRyNvgAAAAJ&hl=en',
    qualifications: [
      'Ph.D. in Artificial Intelligence (Continuing)',
      'MS in Artificial Intelligence (MSAI)'
    ],
    certificationsTraining: [
      'Office Automation — Aptech, 2018',
      'Web Development with PHP — Aptech, 2018',
      'Artificial Intelligence for IT and Non-IT Professionals',
      'SEO (Search Engine Optimization)',
      'Creative Writing',
      'Forensic Psychology (GPA 3.7/4.0)',
      'English Proficiency Certificate',
      'Python Development',
      'Generative AI',
      'Academic Writing'
    ],
    experienceDetails: [
      'Visiting Lecturer — The Islamia University of Bahawalpur (Mar 2023 – Spring 2026): Taught undergraduate and graduate computer science courses; supervised student projects and conducted practical lab sessions.',
      'Visiting Lecturer — The Government Sadiq College Women University, Bahawalpur (2023 – Present): Delivered lectures and hands-on sessions in computer science; mentored undergraduate students and assisted with final year projects.'
    ],
    programmingSkills: [
      'Python',
      'C',
      'C++',
      'SQL',
      'PostgreSQL',
      'Flask',
      'Django'
    ],
    coreTechnicalSkills: [
      'Programming: Python, C, C++',
      'Machine Learning / AI: Scikit-learn, TensorFlow, PyTorch, Deep Learning, LLMs',
      'Web Development: Flask, Django, Front-end Integration',
      'Data Science: Pandas, NumPy, Matplotlib, SQL, PostgreSQL, EDA'
    ],
    achievements: [
      '1st Position — Robotics Project, AI Expo, The Islamia University of Bahawalpur (2023)',
      'Participant, AI Expo, The Islamia University of Bahawalpur — 2022, 2023, 2024'
    ],
    researchPublications: [
      '1. Forensic Radiology: A Robust Approach to Biological Profile Estimation from Bone Image Analysis Using Deep Learning. Biomedical Signal Processing and Control, Vol. 105, Article 107661, 2025.',
      '2. Forensic Radiology: An Intelligent Method of Age and Gender Estimation from X-Ray Scanned Bones Images Using Convolutional Neural Networks. Spectrum of Engineering Sciences, pp. 440–487, 2025.',
      '3. A Robust Method of Bipolar Mental Illness Detection from Facial Micro-Expressions Using Machine Learning Methods. Intelligent Automation & Soft Computing, Vol. 39, No. 1, pp. 57–71, 2024.',
      '4. A Deep Learning-Based Automated Approach of Schizophrenia Detection from Facial Micro-Expressions. Intelligent Automation & Soft Computing, Vol. 39, No. 6, pp. 1053–1071, 2024.',
      '5. A Robust Convolutional Neural Network-Based Approach for Human Emotion Classification: Cross-Dataset Validation and Generalization. Spectrum of Engineering Sciences, pp. 782–798, 2025.',
      '6. Digital Image Processing for Ultrasound Images: A Comprehensive Review. Digital Image Processing, Vol. 15, No. 3, 2024.',
      '7. Steganographic Secret Communication Using RGB Pixel Encoding and Cryptographic Security. Spectrum of Engineering Sciences, pp. 323–336, 2025.',
      '8. Bit Pattern Selection-Based Novel Method of Steganography in RGB Encoding Scheme-Based Digital Images. Spectrum of Engineering Sciences, 2025.',
      '9. Readable Text Retrieval from Noise-Influenced Documents Using Image Restoration Methods. Spectrum of Engineering Sciences, pp. 337–360, 2025.',
      '10. Deep Learning-Based Approach for Estimating the Age of Pakistani-Grown Rice Seeds. Spectrum of Engineering Sciences, pp. 557–572, 2025.',
      '11. RiceAgeNet: Age Estimation of Pakistani-Grown Rice Seeds Using Convolutional Neural Networks. International Journal of Computational Intelligence in Control, Vol. 13, No. 2, pp. 831–843, 2021.',
      '12. Parameter Optimization of Autoencoder for Image Classification Using Genetic Algorithm. Spectrum of Engineering Sciences, pp. 201–213, 2025.',
      '13. A Robust Artificial Neural Network Approach for Early Detection of Cardiac Diseases. Spectrum of Engineering Sciences, pp. 499–511, 2025.',
      '14. A Vision-Free Obstacle Detection and Alert System Using Smart Knee Gloves. Spectrum of Engineering Sciences, 2024.',
      '15. An Overview on X-Ray Images Processing: Methods, Challenges & Issues, and Future Work. International Journal of Computational Intelligence in Control, 2021.',
      '16. Performance Evaluation to Estimate the Dropout of IUB Students Using Data Mining Techniques. International Journal of Applied Engineering Research, 2021.',
      '17. Explainable Edge AI for Early Detection of Plant Diseases in Smart Agriculture Using Lightweight MobileNetV2 with Gradient Saliency. Spectrum of Engineering Sciences, Vol. 4, No. 4, pp. 167–192, 2026.',
      '18. Predictive Heart Health Analysis: Machine Learning with the Cardiovascular Disease Dataset. Spectrum of Engineering Sciences, Vol. 4, No. 5, pp. 163–176, 2026.',
      '19. FGAN-AD-U: Unsupervised Multi-Scale Graph-Transformer Reconstruction for Industrial Anomaly Detection. Proceedings of the International Conference on Agents and Artificial Intelligence (ICAART), Vol. 3, pp. 2073–2081, 2026.'
    ]
  },
  {
    id: 'prof-math-fluid-mechanics',
    numericId: 23,
    name: 'Arshad Ali',
    designation: 'Lecturer',
    cardDesignation: 'Lecturer',
    department: 'Faculty of Science & Technology • Department of Mathematics',
    highestDegree: 'M.Phil. in Mathematics (Fluid Mechanics)',
    experienceYears: '17 Years',
    specialization: 'Fluid Mechanics, Mathematical Modelling, Differential Equations & Numerical Analysis',
    researchArea: 'Fluid Mechanics, Fluid Dynamics, Differential Equations & Computational Mathematics',
    intro: 'Arshad Ali is a Senior Mathematics Lecturer with 17 years of teaching experience at dynamic academic and educational institutions. Holds an M.Phil. in Mathematics with specialization in Fluid Mechanics and advanced mathematical analysis, with expertise in applied mathematics, scientific computing, MATLAB, Mathematica, and LaTeX.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-12-21%20at%2012.17.08%20AM.jpeg',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-12-21%20at%2012.17.08%20AM.jpeg',
    objectPosition: 'object-top',
    qualifications: [
      'M.Phil. in Mathematics, with specialization in Fluid Mechanics and advanced mathematical analysis.',
      'Strong academic background in applied mathematics, mathematical modelling, differential equations, and fluid dynamics.',
      'Proficient in scientific computing, mathematical analysis, and computational techniques for solving complex mathematical problems.'
    ],
    experienceDetails: [
      '17 Years of Teaching Experience in mathematics at dynamic academic and educational institutions.',
      'Extensive experience in teaching undergraduate and graduate-level mathematics, fostering analytical thinking, problem-solving abilities, and conceptual understanding among students.',
      'Expertise in mathematical research, computational modelling, numerical methods, and the application of mathematics to scientific and engineering problems.',
      'Experienced in academic assessment, examination duties, paper setting, evaluation, invigilation, and academic administration.'
    ],
    academicAdministration: [
      'Academic assessment, examination duties, paper setting, evaluation, invigilation, and academic administration.'
    ],
    programmingSkills: [
      'MATLAB',
      'Mathematica',
      'LaTeX'
    ],
    coreTechnicalSkills: [
      'MATLAB Programming: Proficient in MATLAB programming, numerical computation, mathematical simulation, computational modelling, and solving complex mathematical problems.',
      'Mathematica Programming: Skilled in Mathematica for symbolic computation, mathematical analysis, visualization, differential equations, and advanced mathematical calculations.',
      'LaTeX: Experienced in LaTeX for professionally formatting mathematical documents, research papers, academic reports, presentations, equations, and thesis manuscripts.',
      'Fluid Mechanics: Strong expertise in mathematical modelling of fluid flow, fluid dynamics, differential equations, and analytical and numerical approaches to fluid mechanics problems.',
      'Mathematical Analysis: Competent in applied mathematics, numerical analysis, differential equations, mathematical modelling, and computational mathematics.',
      'Research & Academic Writing: Capable of preparing research manuscripts, mathematical reports, scholarly documents, and technical presentations using modern computational and typesetting tools.'
    ]
  }
];

/**
 * UCP Bahawalpur Campus Administration Officers
 * Dedicated administrative leadership team managing academic follow-up, student portal, and creative design.
 */
export const ADMINISTRATION_MEMBERS: FacultyMemberData[] = [
  {
    id: 'admin-mr-hafiz-nadeem',
    numericId: 101,
    name: 'Hafiz Nadeem',
    designation: 'Portal Manager',
    department: 'Student Information Systems & Portal Management',
    highestDegree: 'B.Sc Sciences',
    experienceYears: '10 Years',
    specialization: 'Student Portal Management, Academic Database Administration & IT Support',
    intro: 'Senior systems and portal administrator with 10 years of proven experience managing student information systems, academic credentials, online portal services, and student technical assistance.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-10-29T155246.221.png',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-10-29T155246.221.png',
    objectPosition: 'object-center',
    qualifications: [
      'B.Sc Sciences',
      'Database Management & Portal Administration',
      'Student Information Systems (SIS) Certification'
    ],
    experienceDetails: [
      '10 Years Professional Experience in Portal & Systems Management',
      'Portal Manager – University of Central Punjab (UCP) Bahawalpur',
      'Supervision of Student Portal (mcom.pgc.edu.pk / UCP Portal)',
      'Academic results processing, attendance tracking & fee status verification'
    ],
    coreTechnicalSkills: [
      'Student Portal (SIS) Administration',
      'Student Login Credential Management',
      'Academic Records & Transcript Verification',
      'Portal Troubleshooting & Student Helpdesk',
      'Database Ingestion & Attendance Systems'
    ],
    managementLeadershipSkills: [
      'Portal Systems Operations & Technical Support',
      'Student Services & Inquiry Resolution',
      'Data Privacy & Record Confidentiality',
      'System Audit & Regular Maintenance'
    ]
  },
  {
    id: 'admin-miss-alisha-tariq',
    numericId: 102,
    name: 'Alisha Tariq',
    designation: 'Graphic Designer',
    department: 'Media, Creative Branding & Design Operations',
    highestDegree: 'Masters in Computer Science (MCS)',
    experienceYears: '5 Years',
    specialization: 'Graphic Design, Visual Branding, Digital Media & UI/UX Design',
    intro: 'Creative design professional holding a Masters in Computer Science with 5 years of rich experience in visual branding, digital assets, multimedia presentations, and campus marketing collateral.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-17%20at%203.27.42%20AM.jpeg',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-17%20at%203.27.42%20AM.jpeg',
    objectPosition: 'object-top',
    qualifications: [
      'Masters in Computer Science (MCS)',
      'Advanced Visual Communication & Graphic Arts',
      'Digital Media & UI/UX Principles'
    ],
    experienceDetails: [
      '5 Years Professional Experience in Graphic Design & Media',
      'Graphic Designer – University of Central Punjab (UCP) Bahawalpur',
      'Creative visual identity, event branding & official marketing campaigns',
      'Digital social media graphics, print publications & academic brochures'
    ],
    coreTechnicalSkills: [
      'Adobe Creative Suite (Photoshop, Illustrator, InDesign)',
      'Brand Identity & Logo Architecture',
      'Social Media Media Kits & Event Posters',
      'UI/UX Prototyping & Visual Layouts',
      'Computer Science Principles & Digital Media'
    ],
    managementLeadershipSkills: [
      'Creative Direction & Concept Development',
      'Multi-Project Design Delivery & Deadlines',
      'Cross-Functional Collaboration with Academic Faculties',
      'Print Production & Quality Assurance'
    ]
  },
  {
    id: 'admin-irfan',
    numericId: 103,
    name: 'Irfan Haider',
    designation: 'Sports Instructor',
    department: 'Sports, Athletics & Campus Administration',
    highestDegree: 'BS Physical Education and Sports Sciences',
    experienceYears: 'Since September 2025 (PGC)',
    specialization: 'Sports Coaching, Physical Education, Athletic Training & Campus Sports Coordination',
    intro: 'Qualified Sports Instructor holding a BS in Physical Education and Sports Sciences, working with Punjab Group of Colleges (PGC) since September 2025 to lead student athletics, fitness programs, and inter-campus sports activities.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-12-12%20at%202.11.24%20AM.jpeg',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-12-12%20at%202.11.24%20AM.jpeg',
    objectPosition: 'object-top',
    qualifications: [
      'BS Physical Education and Sports Sciences'
    ],
    experienceDetails: [
      'Working in PGC since September 2025 as Sports Instructor',
      'Sports Instructor – University of Central Punjab (UCP) & PGC Bahawalpur',
      'Campus athletic coaching, student fitness coordination & tournament management'
    ],
    coreTechnicalSkills: [
      'Sports Coaching & Athletic Conditioning',
      'Physical Education & Fitness Training',
      'Inter-Campus Sports & Tournament Organization',
      'Student Sports Coordination & Team Management'
    ],
    managementLeadershipSkills: [
      'Campus Athletics & Sports Administration',
      'Student Team Discipline & Mentorship',
      'Sports Gala & Event Execution'
    ]
  },
  {
    id: 'admin-faheem-fazal-qureshi',
    numericId: 104,
    name: 'Faheem Fazal Qureshi',
    designation: 'Academic Followup Incharge',
    department: 'Campus Administration & Academic Affairs',
    highestDegree: 'MBA & M.Sc (Hons) Agriculture',
    experienceYears: '13 Years',
    specialization: 'Academic Followup, Financial Operations & Institutional Coordination',
    intro: 'Experienced administrative leader with 11 years banking experience as OG-1 and 2 years at PGC Main Cluster Office, Bahawalpur. Holds MBA and M.Sc (Hons) in Agriculture.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-10-15%20at%2010.32.37%20PM.jpeg',
    fallbackPhotoUrl: '/images/7JVX7DYr_Whats-App-Image-2026-10-15-at-10-32-37-PM.jpg',
    objectPosition: 'object-top',
    qualifications: [
      'MBA (Master of Business Administration)',
      'M.Sc (Hons) Agriculture',
      'Professional Banking & Administrative Certifications'
    ],
    experienceDetails: [
      'Academic Followup Incharge – UCP Bahawalpur Campus',
      '11 Years Professional Banking Experience as Officer Grade 1 (OG-1)',
      '2 Years Administrative Experience at Punjab Group of Colleges (PGC) Main Cluster Office, Bahawalpur',
      'Institutional operations, academic monitoring & student coordination'
    ],
    coreTechnicalSkills: [
      'Academic Followup & Progress Monitoring',
      'Banking & Financial Compliance (OG-1)',
      'Cluster Office Administration',
      'Student Academic Guidance & Records',
      'Inter-Departmental Coordination'
    ],
    managementLeadershipSkills: [
      'Institutional Operations Management',
      'Academic Followup & Student Advisory',
      'Executive Reporting & Cluster Communication',
      'Conflict Resolution & Problem Solving'
    ]
  },
  {
    id: 'admin-romaisa-rehman',
    numericId: 105,
    name: 'Romaisa Rehman',
    designation: 'Student Coordinator',
    department: 'Campus Administration & Student Support',
    highestDegree: 'BS Zoology',
    experienceYears: '3 Years',
    specialization: 'Student Coordination, Academic Administration & Campus Operations',
    intro: 'Campus administration coordinator holding a BS in Zoology with 3 years of experience supporting student affairs, academic documentation, and administrative operations in Bahawalpur.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-12-10T061845.899.png',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-12-10T061845.899.png',
    objectPosition: 'object-top',
    qualifications: [
      'BS Zoology'
    ],
    experienceDetails: [
      '3 Years Professional Experience in Campus Administration & Coordination',
      'Student Coordinator – University of Central Punjab (UCP) Bahawalpur',
      'Address: Rafi Qamar Road, Azeem Chowk, Ice Factory Street, Bahawalpur'
    ],
    coreTechnicalSkills: [
      'Student Coordination & Front-Desk Support',
      'Academic Records & Documentation',
      'Admission Inquiry & Guidance Support',
      'Office Administration & Scheduling'
    ],
    managementLeadershipSkills: [
      'Campus Operations Coordination',
      'Student & Parent Communication',
      'Event & Departmental Support',
      'Record Keeping & Reporting'
    ]
  },
  {
    id: 'admin-syed-shakeel-abbas',
    numericId: 106,
    name: 'Syed Shakeel Abbas',
    designation: 'Computer Lab Incharge & Teacher Assistant',
    department: 'Computing Laboratories & Academic Administration',
    highestDegree: 'BS Software Engineer',
    experienceYears: 'Fresher',
    specialization: 'MERN Stack Developer, Full-Stack Web Applications & Computer Lab Administration',
    intro: 'BS Software Engineering graduate serving as Computer Lab Incharge & Teacher Assistant at UCP Bahawalpur Campus, bringing MERN Stack development skills to laboratory instruction and student technical support.',
    photoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-12-12%20at%202.16.54%20AM.jpeg?updatedAt=1797071200',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/WhatsApp%20Image%202026-12-12%20at%202.16.54%20AM.jpeg?updatedAt=1797071200',
    objectPosition: 'object-top',
    qualifications: [
      'BS Software Engineer'
    ],
    experienceDetails: [
      'Computer Lab Incharge & Teacher Assistant – University of Central Punjab (UCP) Bahawalpur Campus',
      'Experience: Fresher',
      'Computing laboratory supervision, practical lab setup, and student technical assistance'
    ],
    coreTechnicalSkills: [
      'MERN Stack Developer',
      'Full-Stack Web Development (MongoDB, Express.js, React.js, Node.js)',
      'Computer Laboratory Management & Troubleshooting',
      'Student Lab Guidance & Academic Assistance'
    ],
    programmingSkills: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'JavaScript',
      'HTML5 & CSS3'
    ]
  },
  {
    id: 'admin-muhammad-dilshad',
    numericId: 107,
    name: 'Muhammad Dilshad',
    designation: 'Student Advisor',
    department: 'Student Advisory & Campus Administration',
    highestDegree: 'MA Urdu',
    experienceYears: '6 Years',
    specialization: 'Student Advisory, Academic Counseling & Campus Support',
    intro: 'Dedicated Student Advisor (S/O Khadim Hussain) holding an MA in Urdu with 6 years of experience guiding students through academic advising, admissions support, and campus affairs at UCP Bahawalpur.',
    photoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-12-10T061229.942.png',
    fallbackPhotoUrl: 'https://ik.imagekit.io/Muffins/image%20-%202026-12-10T061229.942.png',
    objectPosition: 'object-top',
    qualifications: [
      'MA Urdu',
      'Student Counseling & Academic Advisory'
    ],
    experienceDetails: [
      'Student Advisor – University of Central Punjab (UCP) Bahawalpur',
      '6 Years Professional Experience in Student Advisory & Academic Guidance'
    ],
    coreTechnicalSkills: [
      'Student Academic Advising & Mentoring',
      'Admissions & Program Counseling',
      'Student Support & Grievance Resolution',
      'Academic Follow-up & Attendance Coordination'
    ],
    managementLeadershipSkills: [
      'Student Affairs & Campus Coordination',
      'Parent & Guardian Liaison',
      'Orientation & Student Onboarding',
      'Cross-Departmental Collaboration'
    ]
  }
];

export const ADMINISTRATION_CONTACT = {
  title: 'Campus Administration Office',
  phone1: '062-2202030',
  phone2: '062-2202050',
  location: 'Constituent College, UCP Campus, Airport Road, Bahawalpur',
  officeHours: 'Monday – Friday: 8:00 AM – 4:00 PM',
  portalUrl: 'https://mcom.pgc.edu.pk/Student/StdLogin.jsp'
};

