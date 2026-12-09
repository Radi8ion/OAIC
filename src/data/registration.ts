import type { PricingTier } from '@/types';

export const pricingTiers: PricingTier[] = [
  {
    name: 'Non-Member',
    cutoff: '15th September 2026',
    rows: [
      { category: 'Student (Indian)', amount: 'TBD', currency: 'INR' },
      { category: 'Academic (Indian)', amount: 'TBD', currency: 'INR' },
      { category: 'Industry (Indian)', amount: 'TBD', currency: 'INR' },
      { category: 'International', amount: 'TBD', currency: 'USD' },
    ],
  },
  {
    name: 'IEEE Member',
    cutoff: '10th October 2026',
    rows: [
      { category: 'Student (Indian)', amount: 'TBD', currency: 'INR' },
      { category: 'Academic (Indian)', amount: 'TBD', currency: 'INR' },
      { category: 'Industry (Indian)', amount: 'TBD', currency: 'INR' },
      { category: 'International', amount: 'TBD', currency: 'USD' },
    ],
  },
  {
    name: 'On-Site',
    cutoff: 'Conference Day',
    rows: [
      { category: 'Student (Indian)', amount: 'TBD', currency: 'INR' },
      { category: 'Academic (Indian)', amount: 'TBD', currency: 'INR' },
      { category: 'Industry (Indian)', amount: 'TBD', currency: 'INR' },
      { category: 'International', amount: 'TBD', currency: 'USD' },
    ],
  },
];

export const registrationIncludes = [
  'Access to all technical sessions',
  'Conference proceedings (digital)',
  'Welcome reception',
  'Morning/afternoon coffee and lunch',
  'Conference kit & badge',
];

export const studentOffer = {
  validUntil: 'December 10, 2026',
  intro:
    'OAIC 2026 invites undergraduate, postgraduate and PhD scholars to participate in the conference and engage with leading experts, researchers, academicians and industry professionals in Artificial Intelligence.',
  fees: [
    { category: 'UG / PG Students', fee: '₹600' },
    { category: 'UG / PG Students (Active IEEE Members)', fee: '₹300' },
    { category: 'PhD Scholars', fee: '₹700' },
    { category: 'PhD Scholars (Active IEEE Members)', fee: '₹350' },
    { category: 'Workshop Entry Only (December 18, 2026)', fee: '₹200' },
    { category: 'Hackathon Participants', fee: 'FREE*' },
    { category: 'IEEE Computer Society Membership (Active)', fee: 'FREE*' },
    { category: 'Top 10 Students Endorsed by Head of Department', fee: 'FREE*' },
  ],
  feeNote: 'Free participation and membership offers are subject to eligibility verification and applicable conditions.',
  outstation:
    'Complimentary accommodation may be provided to outstation student participants on a first-come, first-served basis, subject to availability.',
  conditions: [
    'The special student registration offer is valid only until December 10, 2026.',
    'Complimentary accommodation and participation are subject to availability and verification of eligibility.',
    'Participants availing complimentary registration or accommodation are expected to attend all scheduled conference sessions.',
    'Hackathon participants must undergo the prescribed verification process.',
    'Active IEEE membership must be supported by valid membership credentials.',
    'The complimentary participation offer for the Top 10 students requires endorsement from the respective Head of Department.',
  ],
  closing:
    'Explore emerging AI technologies, interact with distinguished experts, present your ideas and connect with the wider AI research and innovation community.',
};

export const authorRegistration = {
  lastDate: 'December 2, 2026',
  instructions: [
    'At least one author of each accepted paper must be registered for the conference to have the paper included in the conference proceedings and IEEE Xplore.',
    'The manuscripts may contain six pages. Up to two (2) additional pages are permissible with over-length page charges (Rs.1000/page for Indian and USD 50/page for abroad). The maximum number of pages per manuscript allowed is eight (8).',
    'After completing the payment, authors must fill out the Author Registration form to complete the registration process.',
    'If you are not an author and wish to attend the conference, please register as an attendee by paying the applicable fee mentioned above and then filling out the attendee registration form. Authors who have already registered as authors should not fill out this form.',
    'Registration fee is based on the attendee/participant’s country/institute.',
    'There is no refund against cancellation.',
  ],
  contact: {
    email: 'oaic2026@soa.ac.in',
    phones: ['+91 9827452252', '+91 9502574716'],
  },
};

export const bankDetails = [
  { label: 'Name of the Account Holder', value: 'AIC-SOA Foundation, Bhubaneswar' },
  { label: 'Account No.', value: '5391191570' },
  { label: 'Bank Name', value: 'Central Bank of India, Khandagiri Branch, Bhubaneswar' },
  { label: 'IFSC Code', value: 'CBIN0283529' },
  { label: 'SWIFT Code', value: 'CBININBBBHU' },
];

export const upiId = '20260192829440-iservuqrsbrp@cbin';

export const registrationExcludes = [
  'Accommodation (see Travel page)',
  'Transportation to/from venue',
  'Tourist excursions',
  'Workshop fee (separate registration)',
];
