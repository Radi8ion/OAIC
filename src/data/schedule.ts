export type SessionKind =
  | 'registration'
  | 'break'
  | 'ceremony'
  | 'keynote'
  | 'panel'
  | 'talk'
  | 'track'
  | 'workshop'
  | 'social';

export type TrackAccent = 'student' | 'faculty' | 'quantum';

export interface ProgramSession {
  title: string;
  kind: SessionKind;
  subtitle?: string;
  people?: string[];
  accent?: TrackAccent;
}

export interface ProgramSlot {
  time: string;
  note?: string;
  sessions: ProgramSession[];
}

export interface ProgramDay {
  id: string;
  tag: string;
  day: string;
  month: string;
  weekday: string;
  title: string;
  summary: string;
  venue?: string;
  slots: ProgramSlot[];
}

export const programDays: ProgramDay[] = [
  {
    id: 'dec-18',
    tag: 'Pre-Conference',
    day: '18',
    month: 'Dec 2026',
    weekday: 'Friday',
    title: 'Workshops & Tutorials',
    summary: 'AI/ML workshops for students, AI tutorials for faculty and a Quantum Science & Computing workshop.',
    venue: 'SOA Campus-I',
    slots: [
      { time: '8:30 – 9:30 AM', sessions: [{ title: 'Registration', kind: 'registration' }] },
      { time: '9:30 – 10:00 AM', sessions: [{ title: 'Inaugural Address', kind: 'ceremony' }] },
      {
        time: '10:00 – 11:30 AM',
        sessions: [
          {
            title: 'Data, Policy and Innovation Centre',
            kind: 'workshop',
            accent: 'student',
            subtitle: 'AI/ML Workshop for Students / Startup / Entrepreneurs',
            people: ['Yashaswi Mohanty, Senior Data Scientist & Team'],
          },
          {
            title: 'AI Research, Funding Opportunities, Industry Collaboration',
            kind: 'workshop',
            accent: 'faculty',
            subtitle: 'AI Tutorial for Faculty & Scholars (10:00 AM – 1:00 PM)',
            people: [
              'Chita R. Das, Penn State University',
              'Biswashis Gantayet, Business Head, Sovereign AI, HCL Tech',
              'Abani Patra, Tufts University, Massachusetts',
            ],
          },
          {
            title: 'Quantum Computing Fundamental to Future',
            kind: 'workshop',
            accent: 'quantum',
            subtitle: 'Quantum Computing Workshop',
            people: [
              'Prof. Prasant Panigrahi, CQST, SOA University',
              'Biswajit Pradhan, IIIT Bhubaneswar',
              'Anita Pahi, QNu',
            ],
          },
        ],
      },
      {
        time: '11:30 AM – 1:00 PM',
        sessions: [
          {
            title: 'AI/ML Workshop for Students / Startup / Entrepreneurs',
            kind: 'workshop',
            accent: 'student',
            subtitle: 'Resource person',
            people: ['HCL Tech'],
          },
          {
            title: 'AI Research, Funding Opportunities, Industry Collaboration (continued)',
            kind: 'workshop',
            accent: 'faculty',
            subtitle: 'AI Tutorial for Faculty & Scholars',
          },
          {
            title: 'Quantum Computing: From Qubits to Algorithms',
            kind: 'workshop',
            accent: 'quantum',
            subtitle: 'Quantum Computing Workshop',
            people: ['Ritajit Majumder, IBM'],
          },
        ],
      },
      { time: '1:00 – 2:00 PM', sessions: [{ title: 'Lunch Break', kind: 'break' }] },
      {
        time: '2:00 – 4:30 PM',
        sessions: [
          {
            title: 'AI/ML Workshop for Students / Startup / Entrepreneurs',
            kind: 'workshop',
            accent: 'student',
            subtitle: 'Resource person',
            people: ['Ajitesh Kumar, Google Inc.'],
          },
          {
            title: 'AI Tutorial for Faculty & Scholars',
            kind: 'workshop',
            accent: 'faculty',
            people: ['Dr. Abhishek Appaji, CEO, A-Collective, SMIEEE'],
          },
          {
            title: 'Hardware Acceleration of Code-Based Post-Quantum Cryptography (PQC)',
            kind: 'workshop',
            accent: 'quantum',
            subtitle: 'Quantum Computing Workshop',
            people: [
              'Prof. Swagata Mandal, Jalpaiguri Govt. Engineering College',
              'Dr. Suman Sau, ITER, SOA University',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'dec-19',
    tag: 'Conference Day 1',
    day: '19',
    month: 'Dec 2026',
    weekday: 'Saturday',
    title: 'Keynotes, Panels & Cultural Evening',
    summary: 'Keynotes, panels on AI and Quantum, technical tracks, poster sessions and the inaugural cultural evening.',
    venue: 'SOA Campus-II',
    slots: [
      { time: '9:00 – 9:45 AM', sessions: [{ title: 'Registration & Networking Tea', kind: 'registration' }] },
      { time: '9:45 – 10:00 AM', sessions: [{ title: 'Opening Remarks', kind: 'ceremony' }] },
      {
        time: '10:00 – 10:45 AM',
        sessions: [
          {
            title: 'Keynote 1',
            kind: 'keynote',
            people: ['B. Ravindran, Robert Bosch Centre for Data Science and AI, IIT Madras'],
          },
        ],
      },
      {
        time: '10:45 – 11:45 AM',
        sessions: [
          {
            title: 'Panel 1: AI and Quantum in Odisha: Current State and Future Directions',
            kind: 'panel',
            subtitle: 'Moderators',
            people: ['Ajaya Mohanty, Deloitte, USA', 'Prof. Prasanta K. Panigrahi, Director, CQST, SOA'],
          },
        ],
      },
      {
        time: '11:45 AM – 1:15 PM',
        sessions: [
          {
            title: 'Technical Tracks 1 – 6',
            kind: 'track',
            subtitle: '2 onsite and 4 virtual',
          },
          { title: 'Poster Presentation Session I', kind: 'track' },
          { title: 'Inauguration of AI Startup Exhibition and Hackathon Finalists', kind: 'ceremony' },
        ],
      },
      { time: 'Lunch', sessions: [{ title: 'Lunch Break', kind: 'break' }] },
      {
        time: '2:30 – 3:15 PM',
        sessions: [
          {
            title: 'Keynote 2',
            kind: 'keynote',
            people: ['Dr. J.B.V. Reddy, Mission Director, National Quantum Mission'],
          },
        ],
      },
      {
        time: '3:15 – 4:15 PM',
        sessions: [
          {
            title: 'Panel 2: Opportunities and Challenges in AI Research',
            kind: 'panel',
            subtitle: 'Focused panel for students and scholars',
            people: ['Moderator: Abani Patra, Tufts University'],
          },
        ],
      },
      {
        time: '4:15 – 5:00 PM',
        sessions: [
          {
            title: 'Invited Talks',
            kind: 'talk',
            subtitle: 'Up to 2 talks',
            people: ['Rear Admiral Subasish Gantayet', 'Dr. Ashwini Kumar Rath, Founder and CEO, Batoi'],
          },
        ],
      },
      {
        time: '5:00 – 5:40 PM',
        sessions: [{ title: 'Poster Presentation Session II (Judging Session)', kind: 'track' }],
      },
      {
        time: '5:40 – 6:30 PM',
        sessions: [
          {
            title: 'Inaugural and Cultural Evening',
            kind: 'social',
            people: ['Dr. Mukesh Mahaling, Minister, E&IT, Odisha'],
          },
        ],
      },
    ],
  },
  {
    id: 'dec-20',
    tag: 'Conference Day 2',
    day: '20',
    month: 'Dec 2026',
    weekday: 'Sunday',
    title: 'Startups, Hackathon & Valedictory',
    summary: 'Keynotes, AI & Cybersecurity and AI for Startups panels, hackathon finals, startup exhibition, the Odisha AI Policy session and valedictory.',
    venue: 'SOA Campus-II',
    slots: [
      { time: '9:00 – 9:30 AM', sessions: [{ title: 'Registration', kind: 'registration' }] },
      {
        time: '9:30 – 10:15 AM',
        sessions: [
          {
            title: 'Keynote 3',
            kind: 'keynote',
            people: ['Sanghamitra Bandyopadhyay, Professor and Former Director, Indian Statistical Institute, Kolkata'],
          },
        ],
      },
      {
        time: '10:15 – 11:00 AM',
        sessions: [
          {
            title: 'Panel 3: AI and Cybersecurity for 5G/6G',
            kind: 'panel',
            people: ['Dr. Debabrata Nayak, PwC', 'Prof. Ashutosh Dutta, John Hopkins University'],
          },
        ],
      },
      {
        time: '11:00 AM – 12:00 PM',
        sessions: [
          {
            title: 'Industry Sessions',
            kind: 'talk',
            people: ['HCL-Tech', 'Mayukha Pal, ABB'],
          },
        ],
      },
      {
        time: '12:00 – 1:00 PM',
        sessions: [
          {
            title: 'Invited Talks (Tentative)',
            kind: 'talk',
            subtitle: 'Up to 3 talks',
            people: ['Ujjawal Maulik, Jadavpur University', 'To be announced', 'To be announced'],
          },
        ],
      },
      { time: 'Lunch', sessions: [{ title: 'Lunch Break', kind: 'break' }] },
      {
        time: '2:00 – 2:45 PM',
        sessions: [
          {
            title: 'Keynote 4',
            kind: 'keynote',
            people: ['Ms. Debjani Ghosh, NITI Aayog'],
          },
        ],
      },
      {
        time: '2:45 – 3:30 PM',
        sessions: [
          {
            title: 'Panel: AI for Startups: Challenges and Way Forward',
            kind: 'panel',
            people: ['Moderator: Lopa Mishra Jena, CEO, AIC-SOA'],
          },
        ],
      },
      {
        time: '3:30 – 5:00 PM',
        sessions: [
          { title: 'Technical Tracks 7 – 12', kind: 'track' },
          { title: 'Hackathon and Startup Evaluation', kind: 'track' },
        ],
      },
      {
        time: '5:00 PM',
        sessions: [
          {
            title: 'Special Session: Odisha AI Policy',
            kind: 'talk',
            people: ['Shri Vishal Kumar Dev, IAS, E&IT, Govt. of Odisha'],
          },
        ],
      },
      { time: '5:20 PM', sessions: [{ title: 'Valedictory Ceremony: Awards and Closing Remarks', kind: 'ceremony' }] },
    ],
  },
];
