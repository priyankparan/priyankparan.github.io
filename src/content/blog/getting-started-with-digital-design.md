---
title: "Getting Started with Digital Design and RTL Thinking"
date: "2026-11-18"
description: "Early notes on shifting from sequential software code to concurrent hardware description in Verilog and SystemVerilog."
tags:
  - Digital Electronics
  - VLSI
  - Verilog
draft: false
---

Learning digital design starts with a mental shift: unlike software instructions that execute one line after another on a CPU, hardware description languages describe **circuits that operate concurrently** on every clock edge or signal transition.

## Thinking in wires and registers

Before writing a module in Verilog or SystemVerilog, it helps to sketch the physical datapath first:

- Which signals are **combinational** logic (`always_comb` / `assign`)?
- Which values must hold state across clock cycles using **flip-flops** (`always_ff`)?
- Where can unintended latches appear if an `if` or `case` branch leaves a signal unassigned?

Keeping combinational next-state logic separate from sequential register updates makes waveforms much easier to reason about during simulation.

## A small synchronous counter example

```systemverilog
module up_counter #(
  parameter int WIDTH = 4
) (
  input  logic             clk,
  input  logic             rst_n,
  input  logic             enable,
  output logic [WIDTH-1:0] count
);
  always_ff @(posedge clk or negedge rst_n) begin
    if (!rst_n) begin
      count <= '0;
    end else if (enable) begin
      count <= count + 1'b1;
    end
  end
endmodule
```

## What I verify first in simulation

Every small module goes through a simple checklist in a testbench before moving forward:

1. Reset behavior puts outputs into a known state.
2. Enable gating holds the register value cleanly without glitches.
3. Rollover at the maximum bit width behaves as expected.

As this learning repository grows, the next step is connecting these building blocks to synthesis constraints and timing analysis concepts so simulation behavior aligns with real FPGA hardware rules.
