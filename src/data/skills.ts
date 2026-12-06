export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'digital-vlsi',
    title: 'Digital Design & VLSI Foundations',
    summary: 'Core topics explored through coursework and structured RTL study.',
    items: [
      'Digital Logic Design',
      'Verilog / SystemVerilog',
      'RTL Simulation & Testbenches',
      'FPGA Workflow Fundamentals',
      'Synthesis & Static Timing Concepts',
    ],
  },
  {
    id: 'embedded-simulation',
    title: 'Embedded & Simulation Systems',
    summary: 'Control logic, hardware-adjacent modeling, and engineering math.',
    items: [
      'Embedded C / C++',
      'Python',
      'Ackermann Steering Kinematics',
      'Stanley Lateral Control',
      'Lane Perception Basics',
    ],
  },
  {
    id: 'linux-tooling',
    title: 'Linux, Architecture & Tooling',
    summary: 'Operating environment, version control, and documentation workflow.',
    items: [
      'Arch Linux',
      'Bash & CLI Tooling',
      'Git & GitHub Actions',
      'TypeScript & React (Portfolio)',
      'Markdown Technical Writing',
    ],
  },
];
