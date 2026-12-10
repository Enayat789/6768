/**
 * Portfolio Data Configuration — Rashid Iqbal
 * Edit this file to customize projects, skills, coursework, or social links.
 * Works directly over file:// without needing a build tool or local server.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Rashid Iqbal",
    initials: "RI",
    headline: "Electrical & Electronics Engineering Undergraduate",
    tagline:
      "3rd-year B.Tech (EEE) student focused on VLSI systems, digital chip design, and MATLAB-driven engineering simulation.",
    degree: "B.Tech in Electrical & Electronics Engineering",
    year: "3rd Year (Undergraduate)",
    status: "Open to VLSI & Core Engineering Internships",
    email: "rashidkhan629641@gmail.com",
    phone: "8327637451",
    location: "India"
  },

  skills: [
    {
      id: "vlsi",
      name: "VLSI Design",
      badge: "Core Focus",
      summary:
        "CMOS logic design, transistor-level schematic capture, timing analysis, and physical design fundamentals.",
      topics: [
        "CMOS Inverter & Gate Sizing",
        "Static & Dynamic Logic Families",
        "Propagation Delay & Power Optimization",
        "Stick Diagrams & Layout Basics"
      ]
    },
    {
      id: "chip-design",
      name: "Chip Design",
      badge: "Architecture & RTL",
      summary:
        "Digital integrated circuit architecture from RTL specification and verification to synthesis concepts.",
      topics: [
        "Combinational & Sequential Datapaths",
        "ALU & Register File Architecture",
        "Finite State Machines (FSM)",
        "RTL-to-Gate Synthesis Flow"
      ]
    },
    {
      id: "matlab",
      name: "MATLAB",
      badge: "Simulation & Analysis",
      summary:
        "Numerical computation, signal processing, control system modeling, and automated waveform visualization.",
      topics: [
        "Signal & Filter Modeling",
        "Control System Step/Frequency Response",
        "Matrix & Numerical Solvers",
        "Data Plotting & Script Automation"
      ]
    }
  ],

  coursework: [
    "VLSI Design",
    "Digital Electronics",
    "Semiconductor Devices",
    "Microprocessors & Microcontrollers",
    "Signals & Systems",
    "Control Systems",
    "Analog Electronic Circuits",
    "Network Theory"
  ],

  /**
   * Sample academic / starter project templates aligned with your skills.
   * Replace or update titles, descriptions, and links with your exact college projects.
   */
  projects: [
    {
      id: "cla-adder-vlsi",
      title: "4-Bit Carry Look-Ahead Adder (CMOS)",
      category: "VLSI",
      year: "Academic Template",
      summary:
        "High-speed 4-bit adder topology minimizing carry-propagation delay compared to conventional ripple-carry architectures.",
      tools: ["VLSI", "CMOS Logic", "Timing Analysis"],
      highlights: [
        "Designed Generate (G) and Propagate (P) logic stages to compute carries in parallel.",
        "Evaluated worst-case critical path delay and transistor count trade-offs.",
        "Structured for clean modular scaling to 8-bit and 16-bit datapaths."
      ],
      diagramType: "logic"
    },
    {
      id: "alu-chip-design",
      title: "Single-Cycle 8-Bit ALU Architecture",
      category: "Chip Design",
      year: "Academic Template",
      summary:
        "Compact arithmetic and logic unit supporting addition, subtraction, bitwise operations, and status flag generation.",
      tools: ["Chip Design", "RTL Architecture", "FSM Control"],
      highlights: [
        "Defined opcode decoding for arithmetic, logic, and shift operations.",
        "Integrated Zero, Carry, and Overflow flag evaluation at the output stage.",
        "Verified functional behavior across corner-case input vectors."
      ],
      diagramType: "chip"
    },
    {
      id: "matlab-signal-filter",
      title: "Digital Filter & Signal Analyzer",
      category: "MATLAB",
      year: "Academic Template",
      summary:
        "Interactive MATLAB script suite for designing FIR/IIR filters and inspecting noisy time- and frequency-domain signals.",
      tools: ["MATLAB", "DSP", "FFT Visualization"],
      highlights: [
        "Implemented FFT spectral analysis to isolate noise bands in synthetic waveforms.",
        "Compared Butterworth and Chebyshev frequency magnitude responses.",
        "Automated multi-panel Bode and time-domain comparison plots."
      ],
      diagramType: "wave"
    },
    {
      id: "cmos-ring-oscillator",
      title: "CMOS Inverter & Ring Oscillator Study",
      category: "VLSI",
      year: "Academic Template",
      summary:
        "Characterization of voltage transfer curves, noise margins, and oscillation frequency across odd-stage inverter chains.",
      tools: ["VLSI", "Chip Design", "Device Physics"],
      highlights: [
        "Analyzed PMOS/NMOS width ratio impact on switching threshold (Vm).",
        "Calculated stage delay and dynamic power dissipation vs. supply voltage.",
        "Documented fan-out loading effects on rise and fall transition times."
      ],
      diagramType: "chip"
    }
  ]
};
