export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages-hdls',
    title: 'Languages & HDLs',
    summary: 'Systems programming, scripting, and hardware description languages.',
    items: [
      'C',
      'Python',
      'Rust',
      'Bash / Shell scripting',
      'Verilog',
      'SystemVerilog',
      'VHDL',
    ],
  },
  {
    id: 'eda-simulation',
    title: 'EDA, Simulation & CAD Tools',
    summary: 'RTL simulation, synthesis, schematic capture, layout, and numerical modeling.',
    items: [
      'KiCad',
      'Icarus Verilog',
      'Verilator',
      'Yosys',
      'GTKWave',
      'KLayout',
      'PSpice',
      'Logic.ly',
      'CoppeliaSim',
      'MATLAB',
      'GNU Octave',
      'LabVIEW',
    ],
  },
  {
    id: 'hardware-lab',
    title: 'Hardware & Lab Experience',
    summary: 'Microcontroller schematics, firmware workflows, and hands-on lab builds.',
    items: [
      'ESP32 (schematics & firmware)',
      'Arduino CLI',
      'Robotics & IoT lab work (GU Dept. of ECE Summer Internship)',
    ],
  },
  {
    id: 'linux-tooling',
    title: 'Software & Linux Tooling',
    summary: 'Daily operating environment, version control, and technical documentation.',
    items: [
      'Linux',
      'Git',
      'GitHub',
      'LaTeX',
    ],
  },
];
