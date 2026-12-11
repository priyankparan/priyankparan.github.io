---
title: "VLSI Learning Repository"
category: "Digital Design & RTL"
shortDescription: "Structured study repository covering digital design, Verilog/SystemVerilog/VHDL RTL, open-source simulation and synthesis, and layout exploration."
status: "in-progress"
statusNote: "Ongoing learning repository and reference exercises, not a completed chip-design project."
date: "2026-11-28"
order: 2
featured: true
draft: false
imagePath: "/images/projects/vlsi/cover.webp"
imageAlt: "Digital logic RTL and timing waveform schematic for VLSI Learning repository"
githubUrl: "https://github.com/priyankparan"
technologies:
  - Verilog
  - SystemVerilog
  - VHDL
  - Icarus Verilog
  - Verilator
  - Yosys
  - GTKWave
  - KLayout
highlights:
  - "Writing combinational and synchronous sequential RTL blocks in Verilog, SystemVerilog, and VHDL."
  - "Simulating testbenches with Icarus Verilog and Verilator and inspecting signal transitions in GTKWave."
  - "Exploring RTL synthesis concepts with Yosys and physical layout fundamentals in KLayout."
milestones:
  - "in-progress | Combinational & Sequential RTL Practice | Ongoing RTL modeling exercises in Verilog, SystemVerilog, and VHDL covering multiplexers, adders, counters, and FSMs. | 2026-11-28"
  - "in-progress | Open-Source Simulation & Waveforms | Writing self-checking testbenches simulated with Icarus Verilog and Verilator and inspecting waveforms in GTKWave. | 2026-11-28"
  - "in-progress | Synthesis & Layout Exploration | Studying logic synthesis with Yosys and layout fundamentals using KLayout. | 2026-11-28"
---

## Overview

This repository serves as an organized engineering notebook and practice workspace for **VLSI and digital hardware fundamentals**. Rather than presenting a finished silicon design, it documents progressive exercises across combinational and sequential RTL modules, testbenches simulated with **Icarus Verilog** and **Verilator**, waveform inspection in **GTKWave**, logic synthesis exploration with **Yosys**, and layout practice with **KLayout**.

## Open-Source EDA Flow

```bash
# Compile RTL + testbench with Icarus Verilog, run simulation, inspect in GTKWave
iverilog -g2012 -Wall -o build/sim.vvp rtl/module.sv tb/module_tb.sv
vvp build/sim.vvp
gtkwave build/dump.vcd
```

## Practice Areas

- **Combinational & Sequential RTL:** Multiplexers, adders, counters, and synchronous finite-state machines with clean reset discipline.
- **Self-Checking Testbenches:** Stimulating edge cases and checking reset, overflow, and timing relationships in waveforms.
- **Synthesis & Layout Exploration:** Mapping RTL into standard gates with Yosys and inspecting physical layers in KLayout.
