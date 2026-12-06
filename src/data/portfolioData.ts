import { PortfolioData } from '../types/portfolio';

/**
 * Editable Portfolio Configuration for Bhavesh Ravindra Raut.
 * Update any field below directly in code, or use the in-app "Customize Portfolio"
 * controls to test changes live in the browser (saved to localStorage).
 */
export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullName: 'Bhavesh Ravindra Raut',
    shortName: 'Bhavesh Raut',
    professionalTitle:
      'Aspiring Cloud Engineer | Computer Science Student | Developer | Tech Enthusiast',
    animatedRoles: [
      'Aspiring Cloud Engineer',
      'Computer Science Student',
      'Developer',
      'AI Enthusiast',
    ],
    tagline: 'Building the Future with Code, Cloud & Artificial Intelligence.',
    heroSummary:
      'Second-year B.Tech Computer Science & Engineering student at Smt. Radhikatai Pandav College of Engineering, Nagpur (RTM Nagpur University). Focused on mastering Cloud Computing, AWS, Python, and Generative AI through practical engineering projects.',
    aboutParagraphs: [
      'I am currently pursuing a B.Tech in Computer Science & Engineering (Second Year) at Smt. Radhikatai Pandav College of Engineering, Nagpur under RTM Nagpur University. My academic focus centers on building a strong foundation in core computing principles, programming, and modern software systems.',
      'My primary technical interests lie in Cloud Computing and Amazon Web Services (AWS), alongside Python programming, Generative AI, and full-stack web development. I enjoy bridging foundational engineering concepts with hands-on exploration in cloud architectures and intelligent applications.',
      'Beyond coursework, I actively explore hackathons and developer community events to learn directly from peers and industry practitioners. My long-term career goal is to become a skilled Cloud Engineer and build a successful technology career in a reputed multinational company.',
    ],
    careerInterests: [
      'Cloud Computing',
      'Amazon Web Services (AWS)',
      'Artificial Intelligence',
      'Generative AI',
      'Python Programming',
      'Web Development',
      'Software Engineering',
    ],
    careerGoal:
      'To become a skilled Cloud Engineer and build a successful technology career in a reputed multinational company.',
    availabilityBadgeEnabled: false, // Disabled by default as requested; enable when actively seeking roles
    availabilityBadgeText: 'Available for Opportunities',
    profileImageUrl: '/assets/aistudio/bhavesh_phot_23280872.jpeg',
    githubUrl: 'https://github.com/bhaveshraut21-lgtm',
    linkedinUrl:
      'https://www.linkedin.com/in/bhavesh-raut-b91023412?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    email: '',
    phone: '9356980722',
    contactFormEndpoint: '',
  },

  // Set numeric values here to override computed verified counts, or keep null to auto-count confirmed entries only.
  statsOverrides: {
    projectsCompleted: 5,
    certificationsEarned: null,
    hackathonsParticipated: 7,
    eventsAttended: 6,
  },

  education: [
    {
      id: 'edu-btech-cse',
      degree: 'B.Tech in Computer Science & Engineering',
      field: 'Computer Science & Engineering',
      yearLabel: 'Second Year',
      institution: 'Smt. Radhikatai Pandav College of Engineering, Nagpur',
      university: 'RTM Nagpur University',
      location: 'Nagpur, Maharashtra',
      startYear: '',
      expectedGraduationYear: '',
      academicAchievements: [],
      relevantCoursework: [],
    },
  ],

  skillCategories: [
    {
      id: 'programming',
      title: 'Programming',
      summary: 'Core languages used for academic foundations, problem solving, and web interfaces.',
      skills: [
        { name: 'Python', proficiency: null },
        { name: 'Java', proficiency: null },
        { name: 'JavaScript', proficiency: null },
        { name: 'HTML', proficiency: null },
        { name: 'CSS', proficiency: null },
      ],
    },
    {
      id: 'cloud-devops',
      title: 'Cloud & DevOps',
      summary: 'Cloud platforms and version-control workflows I am actively learning and practicing.',
      skills: [
        { name: 'AWS', proficiency: null },
        { name: 'Google Cloud', proficiency: null },
        { name: 'Git', proficiency: null },
        { name: 'GitHub', proficiency: null },
      ],
    },
    {
      id: 'ai-dev',
      title: 'AI & Development',
      summary: 'Modern application frameworks, generative AI tooling, and API integration.',
      skills: [
        { name: 'Generative AI', proficiency: null },
        { name: 'Google AI Studio', proficiency: null },
        { name: 'React', proficiency: null },
        { name: 'API Integration', proficiency: null },
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      summary: 'Development environments, collaboration platforms, and backend data services.',
      skills: [
        { name: 'VS Code', proficiency: null },
        { name: 'GitHub', proficiency: null },
        { name: 'Firebase', proficiency: null },
        { name: 'MongoDB', proficiency: null },
      ],
    },
  ],

  projects: [
    {
      id: 'proj-rakshak-ai',
      title: 'Rakshak AI – Smart Defence Emergency & Soldier Safety Platform',
      category: 'AI & ML',
      description:
        'Draft concept for an emergency response and soldier safety monitoring platform combining telemetry alerts with AI-assisted situational awareness.',
      fullDetails:
        'Concept entry exploring real-time emergency signal routing, biometric/location anomaly checks, and rapid alert escalation for defence safety scenarios. Currently maintained as an editable architectural draft until implementation milestones and testing are completed.',
      techStack: ['Python', 'Generative AI', 'Cloud Concepts', 'API Integration'],
      status: 'Draft Concept',
      imageUrl: '/src/assets/images/rakshak_ai_concept_1796569983521.jpg',
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'proj-bhavesh-ai',
      title: 'BHAVESH AI – Personal AI Manager',
      category: 'AI & ML',
      description:
        'Draft concept for a personal AI productivity assistant designed to organize study schedules, technical learning logs, and daily tasks.',
      fullDetails:
        'Concept entry focused on building a structured personal assistant workflow powered by Generative AI prompts, task prioritization, and API-driven reminders. Kept in draft status pending full implementation and verification.',
      techStack: ['Python', 'Google AI Studio', 'React', 'Generative AI'],
      status: 'Draft Concept',
      imageUrl: '/src/assets/images/bhavesh_ai_concept_1796569984243.jpg',
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'proj-intel-agent',
      title: 'AI Business Research & Competitive Intelligence Agent',
      category: 'AI & ML',
      description:
        'Draft concept for an automated research workflow that structures market signals and competitive analysis summaries.',
      fullDetails:
        'Concept entry aimed at designing an AI agent pipeline for gathering public business context, organizing structured comparisons, and synthesizing concise briefs. Maintained as an editable draft prior to active deployment.',
      techStack: ['Python', 'Generative AI', 'API Integration'],
      status: 'Draft Concept',
      imageUrl: '/src/assets/images/intel_agent_concept_1796569983289.jpg',
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'proj-matoshree-mens-wear',
      title: "Matoshree Men's Wear – E-commerce / Business Website",
      category: 'Web Development',
      description:
        'Draft concept for a clean business storefront and digital catalog experience tailored for a local menswear brand.',
      fullDetails:
        'Concept entry planning a responsive storefront layout with product showcases, inquiry flows, and clear brand presentation for Matoshree Men’s Wear. Currently tracked as a draft project until live build and launch are confirmed.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'React'],
      status: 'Draft Concept',
      imageUrl: '/src/assets/images/matoshree_menswear_concept_1796569984234.jpg',
      githubUrl: '',
      liveDemoUrl: '',
    },
  ],

  experiences: [
    {
      id: 'exp-psk-internship',
      organization: 'PSK Technologies Pvt. Ltd.',
      role: 'Project Development Internship',
      track: 'Python + Generative AI',
      startDate: '10 December 2026',
      endDate: '',
      status: 'Upcoming',
      description:
        'Planned project development internship focused on Python programming and Generative AI application workflows. Scheduled to begin on 10 December 2026.',
      responsibilities: [
        'Explore Python-based development workflows and Generative AI API integrations',
        'Contribute to guided project modules and technical documentation during the track',
      ],
      technologies: ['Python', 'Generative AI', 'API Integration'],
      achievements: [],
    },
  ],

  certifications: [
    {
      id: 'cert-google-prompting-specialization',
      name: 'Google Prompting Essentials (Specialization — 4 Courses)',
      organization: 'Google · Coursera',
      issueDate: 'May 22, 2026',
      category: 'Generative AI',
      assetUrl: '/assets/aistudio/Coursera_1MG5QQF63BR4_1e7566b5.pdf',
      previewImageUrl: '/assets/certificates/Coursera_1MG5QQF63BR4_1e7566b5.jpg',
      assetType: 'pdf',
      verificationUrl: 'https://coursera.org/verify/specialization/1MG5QQF63BR4',
      verified: true,
    },
    {
      id: 'cert-google-prompting-credly',
      name: 'Google Prompting Essentials — Official Credential Badge',
      organization: 'Google · Coursera (Credly)',
      issueDate: 'May 22, 2026',
      category: 'Generative AI',
      assetUrl: '/assets/aistudio/GooglePromptingEssentials_Badge20260522-31-q3xyd4_ff28cb2e.pdf',
      previewImageUrl:
        '/assets/certificates/GooglePromptingEssentials_Badge20260522-31-q3xyd4_ff28cb2e.jpg',
      assetType: 'pdf',
      verificationUrl: 'https://www.credly.com/go/lz9dxz6w',
      verified: true,
    },
    {
      id: 'cert-use-ai-responsibly',
      name: 'Use AI Responsibly',
      organization: 'Google · Coursera',
      issueDate: 'May 22, 2026',
      category: 'Generative AI',
      assetUrl: '/assets/aistudio/Coursera_5VKFDEEQ1GPR_1a88d583.pdf',
      previewImageUrl: '/assets/certificates/Coursera_5VKFDEEQ1GPR_1a88d583.jpg',
      assetType: 'pdf',
      verificationUrl: 'https://coursera.org/verify/5VKFDEEQ1GPR',
      verified: true,
    },
    {
      id: 'cert-maximize-productivity-ai',
      name: 'Maximize Productivity With AI Tools',
      organization: 'Google · Coursera',
      issueDate: 'May 22, 2026',
      category: 'Generative AI',
      assetUrl: '/assets/aistudio/Coursera_GNOX62O421YD_323a3be9.pdf',
      previewImageUrl: '/assets/certificates/Coursera_GNOX62O421YD_323a3be9.jpg',
      assetType: 'pdf',
      verificationUrl: 'https://coursera.org/verify/GNOX62O421YD',
      verified: true,
    },
    {
      id: 'cert-discover-art-prompting',
      name: 'Discover the Art of Prompting',
      organization: 'Google · Coursera',
      issueDate: 'May 22, 2026',
      category: 'Generative AI',
      assetUrl: '/assets/aistudio/Coursera_GHMHC7QFIKLX_77e522c1.pdf',
      previewImageUrl: '/assets/certificates/Coursera_GHMHC7QFIKLX_77e522c1.jpg',
      assetType: 'pdf',
      verificationUrl: 'https://coursera.org/verify/GHMHC7QFIKLX',
      verified: true,
    },
    {
      id: 'cert-creative-expert-partner',
      name: 'Use AI as a Creative or Expert Partner',
      organization: 'Google · Coursera',
      issueDate: 'May 22, 2026',
      category: 'Generative AI',
      assetUrl: '/assets/aistudio/Coursera_52QYLU8FT7P2_1afee121.pdf',
      previewImageUrl: '/assets/certificates/Coursera_52QYLU8FT7P2_1afee121.jpg',
      assetType: 'pdf',
      verificationUrl: 'https://coursera.org/verify/52QYLU8FT7P2',
      verified: true,
    },
    {
      id: 'cert-speed-up-data-analysis',
      name: 'Speed Up Data Analysis and Presentation Building',
      organization: 'Google · Coursera',
      issueDate: 'May 22, 2026',
      category: 'Generative AI',
      assetUrl: '/assets/aistudio/Coursera_S8NIV8W6L8DD_93b0be2f.pdf',
      previewImageUrl: '/assets/certificates/Coursera_S8NIV8W6L8DD_93b0be2f.jpg',
      assetType: 'pdf',
      verificationUrl: 'https://coursera.org/verify/S8NIV8W6L8DD',
      verified: true,
    },
    {
      id: 'cert-start-writing-prompts',
      name: 'Start Writing Prompts like a Pro',
      organization: 'Google · Coursera',
      issueDate: 'May 21, 2026',
      category: 'Generative AI',
      assetUrl: '/assets/aistudio/Coursera_4JEWLL8N6UZ1_8ebf0ec1.pdf',
      previewImageUrl: '/assets/certificates/Coursera_4JEWLL8N6UZ1_8ebf0ec1.jpg',
      assetType: 'pdf',
      verificationUrl: 'https://coursera.org/verify/4JEWLL8N6UZ1',
      verified: true,
    },
    {
      id: 'cert-design-prompts-work',
      name: 'Design Prompts for Everyday Work Tasks',
      organization: 'Google · Coursera',
      issueDate: 'May 21, 2026',
      category: 'Generative AI',
      assetUrl: '/assets/aistudio/Coursera_GP1INS5VH3P1_5a129707.pdf',
      previewImageUrl: '/assets/certificates/Coursera_GP1INS5VH3P1_5a129707.jpg',
      assetType: 'pdf',
      verificationUrl: 'https://coursera.org/verify/GP1INS5VH3P1',
      verified: true,
    },
    {
      id: 'cert-ms-learn-power-apps',
      name: 'How to build the User Interface in a canvas app in Power Apps',
      organization: 'Microsoft Learn',
      issueDate: 'May 21, 2026',
      category: 'Other',
      assetUrl:
        '/assets/aistudio/Achievements_-_bhaveshraut-9539___Microsoft_Learn__1__b843f18a.pdf',
      previewImageUrl:
        '/assets/certificates/Achievements_-_bhaveshraut-9539___Microsoft_Learn__1__b843f18a.jpg',
      assetType: 'pdf',
      verificationUrl: '',
      verified: true,
    },
  ],

  achievements: [
    {
      id: 'ach-codekshetra',
      title: 'CODEKSHETRA Hackathon',
      category: 'Hackathons',
      date: '',
      organizer: 'Hackathon Initiative',
      description:
        'Draft entry prepared to document hackathon participation, problem statement, prototype architecture, and verified results once confirmed.',
      status: 'Draft / Planned',
      outcome: '',
      imageUrl: '',
    },
    {
      id: 'ach-aws-events',
      title: 'AWS Community Events',
      category: 'Technical Events',
      date: '',
      organizer: 'AWS Community',
      description:
        'Draft entry for tracking attendance and key learnings from AWS community meetups, cloud architecture sessions, and hands-on labs.',
      status: 'Draft / Planned',
      outcome: '',
      imageUrl: '',
    },
    {
      id: 'ach-gdg-events',
      title: 'Google Cloud / GDG Events',
      category: 'Developer Conferences',
      date: '',
      organizer: 'Google Developer Groups / Google Cloud',
      description:
        'Draft entry for recording Google Cloud and GDG workshops, developer conferences, and verified session takeaways.',
      status: 'Draft / Planned',
      outcome: '',
      imageUrl: '',
    },
  ],

  // Keep empty until user confirms official community or volunteering involvement
  community: [],

  resume: {
    pdfUrl:
      'https://www.linkedin.com/in/bhavesh-raut-b91023412?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    fileName: 'Bhavesh_Ravindra_Raut_Resume.pdf',
    lastUpdated: '',
    notes:
      'Upload a PDF resume or configure a hosted PDF URL using the Customize Resume action to enable direct preview and download.',
  },
};
