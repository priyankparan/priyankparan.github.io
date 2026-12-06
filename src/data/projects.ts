export type ProjectStatus = 'completed' | 'in-progress' | 'planned';

export interface Project {
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  detailedDescription: string;
  status: ProjectStatus;
  statusNote: string;
  technologies: string[];
  imagePath: string;
  imageAlt: string;
  githubUrl: string;
  demoUrl?: string;
  featured: boolean;
  highlights: string[];
}

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  completed: 'Completed',
  'in-progress': 'In progress',
  planned: 'Planned',
};

/**
 * To add a new project, append a Project entry to PROJECTS below.
 * Place optional screenshots under public/images/projects/<slug>/ and set imagePath.
 */
export const PROJECTS: Project[] = [
  {
    title: 'Niti Vahan — eYRC 2026–27 Simulation',
    slug: 'niti-vahan-eyantra',
    category: 'Robotics Simulation · Team 2383',
    shortDescription:
      'Autonomous vehicle navigation pipeline in CoppeliaSim using Python and OpenCV—combining Bird’s-Eye View lane perception, HSV detection, Ackermann kinematics, and Stanley lateral control.',
    detailedDescription:
      'Built for the e-Yantra Robotics Competition (eYRC 2026–27) Niti Vahan theme as part of Team 2383. Currently in the simulation stage, this work implements a closed-loop navigation stack inside CoppeliaSim using Python and OpenCV to process perspective-warped lane views, detect traffic signs and obstacles in HSV color space, and compute steering commands through Ackermann kinematics and a Stanley lateral controller.',
    status: 'in-progress',
    statusNote:
      'Active simulation stage for eYRC 2026–27 (Team 2383); not yet deployed to physical hardware.',
    technologies: [
      'Python',
      'OpenCV',
      'CoppeliaSim',
      'Ackermann Kinematics',
      'Stanley Lateral Control',
    ],
    imagePath: '/images/projects/niti-vahan/cover.webp',
    imageAlt: 'Niti Vahan Ackermann steering and lane tracking simulation schematic',
    githubUrl: 'https://github.com/priyankparan',
    featured: true,
    highlights: [
      'Bird’s-Eye View perspective transformation and lane perception pipeline in Python + OpenCV.',
      'HSV color-space filtering for traffic sign and obstacle detection inside CoppeliaSim.',
      'Ackermann steering kinematics paired with Stanley-controller lateral cross-track error correction.',
    ],
  },
  {
    title: 'VLSI Learning Repository',
    slug: 'vlsi-learning',
    category: 'Digital Design & RTL',
    shortDescription:
      'Structured study repository covering digital design, Verilog/SystemVerilog/VHDL RTL, open-source simulation and synthesis, and layout exploration.',
    detailedDescription:
      'This repository serves as an organized engineering notebook and practice workspace for VLSI and digital hardware fundamentals. Rather than presenting a finished silicon design, it documents progressive exercises across combinational and sequential RTL modules, testbenches simulated with Icarus Verilog and Verilator, waveform inspection in GTKWave, logic synthesis exploration with Yosys, and layout practice with KLayout.',
    status: 'in-progress',
    statusNote:
      'Ongoing learning repository and reference exercises, not a completed chip-design project.',
    technologies: [
      'Verilog',
      'SystemVerilog',
      'VHDL',
      'Icarus Verilog',
      'Verilator',
      'Yosys',
      'GTKWave',
      'KLayout',
    ],
    imagePath: '/images/projects/vlsi/cover.webp',
    imageAlt: 'Digital logic RTL and timing waveform schematic for VLSI Learning repository',
    githubUrl: 'https://github.com/priyankparan',
    featured: true,
    highlights: [
      'Writing combinational and synchronous sequential RTL blocks in Verilog, SystemVerilog, and VHDL.',
      'Simulating testbenches with Icarus Verilog and Verilator and inspecting signal transitions in GTKWave.',
      'Exploring RTL synthesis concepts with Yosys and physical layout fundamentals in KLayout.',
    ],
  },
];
