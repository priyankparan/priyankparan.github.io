export interface EducationEntry {
  degree: string;
  field: string;
  institution: string;
  location: string;
  status: string;
  notes: string;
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
  interests: string[];
  currentLearning: string[];
}

export const PROFILE: ProfileConfig = {
  name: 'Priyank Paran Kalita',
  shortName: 'Priyank Paran Kalita',
  headline: 'Electronics & Communication Engineering Student',
  introduction:
    'I’m Priyank Paran Kalita, an Electronics and Communication Engineering student at Gauhati University. I’m interested in semiconductors, VLSI, computer architecture, embedded systems, electronics, and Linux.',
  aboutSummary:
    'I focus on understanding how digital systems work from transistor and RTL abstractions up through firmware and Linux-based tooling. This site documents my simulation work, learning repositories, and technical notes as I build foundational engineering depth.',
  location: 'Guwahati, Assam',
  // Replace this placeholder address with the email you wish to publish publicly.
  email: 'priyankparan.kalita@gmail.com',
  isPlaceholderEmail: false,
  // Public GitHub username used for the unauthenticated GitHub REST API integration.
  githubUsername: 'priyankparan',
  // Optionally list exact repository names under your GitHub account to highlight first.
  pinnedRepositories: ['Website'],
  // Optional profile image: place your image at public/images/profile/profile.webp.
  profileImagePath: '/images/profile/profile.webp',
  // Replace public/documents/resume.pdf with your latest CV without changing the filename.
  resumePath: '/documents/resume.pdf',
  resumeFileName: 'Priyank_Paran_Kalita_Resume.pdf',
  education: {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Electronics and Communication Engineering',
    institution: 'Gauhati University',
    location: 'Guwahati, India',
    status: 'Undergraduate student',
    notes:
      'Coursework and independent study centered on digital electronics, microcontrollers, signals and systems, and VLSI design fundamentals.',
  },
  interests: [
    'Semiconductors',
    'VLSI Design',
    'Computer Architecture',
    'Embedded Systems',
    'Electronics',
    'Linux',
  ],
  currentLearning: [
    'RTL modeling and testbench verification in Verilog and SystemVerilog',
    'Digital synthesis, timing analysis concepts, and FPGA design flows',
    'Autonomous vehicle simulation, lane perception, and lateral control',
    'Reproducible command-line and Git workflows on Arch Linux',
  ],
};
