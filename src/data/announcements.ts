export interface Announcement {
  id: string;
  label: string;
  headline: string;
  heading: string;
  text: string;
  callout: string;
  href: string;
  cta: string;
  external?: boolean;
}

export const announcements: Announcement[] = [
  {
    id: 'hcltech',
    label: 'Industry Collaboration',
    headline: 'Industry Meets Innovation',
    heading: 'HCLTech Joins Hands with OAIC 2026',
    text: 'Strengthening collaboration between industry and academia and creating opportunities for AI innovation and knowledge exchange.',
    callout: 'POWERING THE FUTURE OF AI',
    href: '/patrons-exhibitors',
    cta: 'Patrons & Sponsors',
  },
  {
    id: 'quantum-workshop',
    label: 'Special Announcement',
    headline: 'Explore the Quantum Frontier',
    heading: 'Special Quantum Computing Workshop',
    text: 'Discover emerging concepts, technologies and research opportunities in Quantum Computing.',
    callout: 'DECEMBER 18, 2026',
    href: '/program/at-a-glance',
    cta: 'View workshop schedule',
  },
  {
    id: 'odisha-ai-policy',
    label: 'Policy Special',
    headline: 'Odisha’s AI Vision',
    heading: 'Special Session on Odisha’s AI Policy',
    text: 'Explore Odisha’s emerging AI ecosystem, policy priorities, strategic opportunities and the roadmap for responsible AI-led development.',
    callout: 'POLICY, TECHNOLOGY AND INNOVATION',
    href: '/program/at-a-glance',
    cta: 'View program',
  },
  {
    id: 'dpic-session',
    label: 'Special Announcement',
    headline: 'Bridging AI, Data and Public Policy',
    heading: 'DPIC Special Session for Students',
    text: 'The Data, Policy and Innovation Centre (DPIC) will host a special session for students, exploring the intersection of data, technology, policy and innovation.',
    callout: 'DECEMBER 18, 2026, 10:00 AM',
    href: 'https://www.datapolicyinnovationcentre.org/',
    cta: 'Visit DPIC website',
    external: true,
  },
  {
    id: 'faculty-workshop',
    label: 'Special Announcement',
    headline: 'More Learning. More Innovation.',
    heading: 'Special Faculty Workshop',
    text: 'An exclusive learning and knowledge-sharing session designed for faculty members.',
    callout: 'DECEMBER 18, 2026',
    href: '/program/at-a-glance',
    cta: 'View workshop schedule',
  },
  {
    id: 'student-workshop',
    label: 'Special Announcement',
    headline: 'Learn. Experiment. Innovate.',
    heading: 'Special Student Workshop',
    text: 'An exclusive opportunity for students to explore AI technologies, develop practical skills and interact with experts.',
    callout: 'DECEMBER 18, 2026',
    href: '/program/at-a-glance',
    cta: 'View workshop schedule',
  },
  {
    id: 'ieee-pass',
    label: 'IEEE Members',
    headline: 'A Special Privilege for IEEE Members',
    heading: 'Complimentary Conference Pass',
    text: 'Active IEEE Computer Society members can receive a complimentary conference pass to participate in OAIC 2026.',
    callout: 'ACTIVE MEMBERSHIP VERIFICATION REQUIRED',
    href: '/registration/fees#student-participation',
    cta: 'Registration & eligibility',
  },
  {
    id: 'student-discounts',
    label: 'Student Offer',
    headline: 'Learn More. Pay Less.',
    heading: 'Special Student Registration Discounts',
    text: 'Special discounted registration rates for undergraduate, postgraduate and PhD students.',
    callout: 'VALID UNTIL DECEMBER 10, 2026',
    href: '/registration/fees#student-participation',
    cta: 'View student fees',
  },
  {
    id: 'top-students',
    label: 'Student Opportunity',
    headline: 'Your Opportunity to Experience AI',
    heading: 'Complimentary Entry for Top 5 Students',
    text: 'Five outstanding students nominated by AI-related institutions may receive complimentary entry to OAIC 2026.',
    callout: 'INSTITUTIONAL NOMINATION REQUIRED',
    href: '/registration/fees#student-participation',
    cta: 'Eligibility details',
  },
  {
    id: 'grand-invitation',
    label: 'OAIC 2026',
    headline: 'The AI Community Comes Together',
    heading: '1st Odisha AI Conference',
    text: 'Keynotes, research presentations, tutorials, workshops, panel discussions, a hackathon and an innovation showcase.',
    callout: 'DECEMBER 18 TO 20, 2026 AT SOA UNIVERSITY, BHUBANESWAR, ODISHA',
    href: '/registration/fees',
    cta: 'Register at www.oaic.in',
  },
];
