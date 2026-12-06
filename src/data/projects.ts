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
    title: 'Niti Vahan — e-Yantra Simulation',
    slug: 'niti-vahan-eyantra',
    category: 'Robotics Simulation',
    shortDescription:
      'Autonomous vehicle simulation study exploring lane perception, Ackermann steering kinematics, and Stanley lateral path tracking.',
    detailedDescription:
      'Niti Vahan is an ongoing e-Yantra simulation project focused on steering an autonomous ground vehicle along a track in simulation. The work centers on breaking down perception and control into testable simulation stages—examining lane detection pipelines, bicycle/Ackermann steering geometry, and cross-track error correction using a Stanley lateral controller.',
    status: 'in-progress',
    statusNote: 'Simulation work in active development; not yet deployed to physical hardware.',
    technologies: [
      'Python',
      'Ackermann Kinematics',
      'Stanley Controller',
      'Lane Perception',
      'Simulation',
    ],
    imagePath: '/images/projects/niti-vahan/cover.webp',
    imageAlt: 'Niti Vahan Ackermann steering and lane tracking simulation schematic',
    githubUrl: 'https://github.com/priyankparan',
    featured: true,
    highlights: [
      'Exploring camera-based lane boundary extraction and centerline estimation in simulation.',
      'Modeling Ackermann steering geometry constraints for smooth heading updates.',
      'Evaluating Stanley-controller cross-track and heading error terms during cornering.',
    ],
  },
  {
    title: 'VLSI Learning Repository',
    slug: 'vlsi-learning',
    category: 'Digital Design & RTL',
    shortDescription:
      'Structured study repository covering digital design, Verilog/SystemVerilog RTL, simulation, verification, synthesis, timing, and FPGA concepts.',
    detailedDescription:
      'This repository serves as an organized engineering notebook and practice workspace for VLSI and digital hardware fundamentals. Rather than presenting a finished silicon design, it documents progressive exercises across combinational and sequential RTL modules, self-checking testbenches, waveform inspection, and conceptual notes on synthesis and static timing analysis.',
    status: 'in-progress',
    statusNote: 'Ongoing learning repository and reference exercises, not a completed chip-design project.',
    technologies: [
      'Verilog',
      'SystemVerilog',
      'RTL Design',
      'Verification',
      'Static Timing Analysis',
      'FPGA Fundamentals',
    ],
    imagePath: '/images/projects/vlsi/cover.webp',
    imageAlt: 'Digital logic RTL and timing waveform schematic for VLSI Learning repository',
    githubUrl: 'https://github.com/priyankparan',
    featured: true,
    highlights: [
      'Building clean combinational and synchronous sequential building blocks in Verilog/SystemVerilog.',
      'Writing structured testbenches to inspect state transitions and edge cases via waveform simulation.',
      'Documenting setup/hold timing relationships, synthesis trade-offs, and FPGA mapping concepts.',
    ],
  },
];
