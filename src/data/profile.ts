export interface PriorEducationEntry {
  level: string;
  year: string;
  school: string;
  board: string;
  result: string;
}

export interface ExperienceEntry {
  title: string;
  organization: string;
  period: string;
  type: 'Competition' | 'Internship' | string;
  status: 'Ongoing' | 'Completed';
  summary: string;
  highlights?: string[];
  tools?: string[];
  projectSlug?: string;
}

export interface EducationEntry {
  degree: string;
  field: string;
  institution: string;
  shortInstitution: string;
  location: string;
  timeline: string;
  status: string;
  cgpa: string;
  sgpaBreakdown: string;
  notes: string;
  coursework: string[];
  priorEducation: PriorEducationEntry[];
}

export interface ProfileConfig {
  name: string;
  shortName: string;
  headline: string;
  introduction: string;
  aboutSummary: string;
  location: string;
  email: string;
  isPlaceholderEmail: boolean;
  githubUsername: string;
  pinnedRepositories: string[];
  profileImagePath: string;
  resumePath: string;
  resumeFileName: string;
  education: EducationEntry;
  experiences: ExperienceEntry[];
  interests: string[];
  currentLearning: string[];
}

export const PROFILE: ProfileConfig = {
  name: 'Priyank Paran Kalita',
  shortName: 'Priyank Paran Kalita',
  headline: 'Electronics & Communication Engineering Student',
  introduction:
    'I’m Priyank Paran Kalita, an Electronics and Communication Engineering student at Gauhati University (GUIST). I’m interested in semiconductors, VLSI, computer architecture, embedded systems, electronics, and Linux.',
  aboutSummary:
    'I focus on understanding how digital systems work from transistor and RTL abstractions up through firmware, robotics simulation, and Linux-based tooling. This site documents my coursework, simulation work, learning repositories, and technical notes as I build foundational engineering depth.',
  location: 'Guwahati, Assam',
  email: 'priyankparan.kalita@gmail.com',
  isPlaceholderEmail: false,
  // Public GitHub username used for the unauthenticated GitHub REST API integration.
  githubUsername: 'priyankparan',
  // Optionally list exact repository names under your GitHub account to highlight first.
  pinnedRepositories: ['Website'],
  // Optional profile image: place your image at public/images/profile/profile.jpg.
  profileImagePath: '/images/profile/profile.jpg',
  // Point to your uploaded resume file inside public/documents/.
  resumePath: '/documents/Priyank%20-%20Resume.pdf',
  resumeFileName: 'Priyank_Paran_Kalita_Resume.pdf',
  education: {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Electronics and Communication Engineering (ECE)',
    institution:
      'Gauhati University Institute of Science and Technology (GUIST), Gauhati University',
    shortInstitution: 'GUIST, Gauhati University',
    location: 'Guwahati, India',
    timeline: '2025 – 2029',
    status: '2nd Year · 3rd Semester',
    cgpa: '7.65',
    sgpaBreakdown: 'Semester I SGPA: 7.11 · Semester II SGPA: 8.09',
    notes:
      'Undergraduate engineering study spanning foundational electrical & electronics engineering, programming, engineering graphics, and independent digital/VLSI exploration.',
    coursework: [
      'ECE111: Basic Electrical & Electronics Engineering',
      'IT111: Fundamentals of Computing',
      'IT121: Programming for Problem Solving',
      'AS113 / AS122: Mathematics-I & Mathematics-II',
      'AS114 / AS121: Physical Science & Chemistry',
      'ESC111 / ESC121: Engineering Graphics & Workshop',
    ],
    priorEducation: [
      {
        level: 'Class XII',
        year: '2024',
        school: 'Kaziranga English Academy, Guwahati',
        board: 'CBSE',
        result: '81%',
      },
      {
        level: 'Class X',
        year: '2022',
        school: 'Brahmaputra Valley English Academy, Guwahati',
        board: 'CBSE',
        result: '92%',
      },
    ],
  },
  experiences: [
    {
      title: 'e-Yantra Robotics Competition (eYRC 2026–27) — Niti Vahan',
      organization: 'Team 2383',
      period: '2026 – 2027 (Stage 2)',
      type: 'Competition',
      status: 'Ongoing',
      summary:
        'Passed Stage 1 (simulation round) in CoppeliaSim using Python and OpenCV—covering Bird’s-Eye View lane perception, HSV traffic sign/obstacle detection, Ackermann kinematics, and Stanley lateral control—and now working on Stage 2.',
      highlights: [
        'Cleared Stage 1 simulation evaluation and advanced to Stage 2 with Team 2383.',
        'Bird’s-Eye View lane perception and perspective transforms using Python and OpenCV.',
        'HSV color-space filtering for traffic sign and obstacle detection inside CoppeliaSim.',
        'Ackermann steering kinematics paired with Stanley lateral control.',
      ],
      tools: ['Python', 'OpenCV', 'CoppeliaSim', 'Git'],
      projectSlug: 'niti-vahan-eyantra',
    },
    {
      title: 'In-House Summer Internship Program',
      organization: 'Dept. of ECE, Gauhati University',
      period: 'July 2026',
      type: 'Internship',
      status: 'Completed',
      summary:
        'Completed an 8-module hands-on program covering LabVIEW, MATLAB, Robotics & IoT, AI/ML fundamentals, Bioinformatics, UI/UX design, video production, and LaTeX documentation.',
      highlights: [
        'Hands-on robotics and IoT lab work alongside embedded ESP32 and Arduino CLI practice.',
        'Technical engineering modules in LabVIEW, MATLAB, and LaTeX documentation.',
        'Cross-disciplinary introductory modules covering AI/ML fundamentals, Bioinformatics, UI/UX design, and video production.',
      ],
      tools: ['LabVIEW', 'MATLAB', 'Robotics & IoT', 'LaTeX'],
    },
  ],
  interests: [
    'Semiconductors',
    'VLSI Design',
    'Computer Architecture',
    'Embedded Systems',
    'Electronics',
    'Linux',
  ],
  currentLearning: [
    'RTL modeling and testbench verification in Verilog, SystemVerilog, and VHDL',
    'Open-source EDA flows using Icarus Verilog, Verilator, Yosys, GTKWave, and KLayout',
    'Autonomous navigation in CoppeliaSim with OpenCV perception and Stanley control',
    'Reproducible systems and firmware workflows on Linux with C, Rust, and ESP32',
  ],
};
