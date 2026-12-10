export interface Tradeoff {
  decision: string;
  why: string;
  tradeoff: string;
}

export interface CaseStudyData {
  problem: string;
  technicalChallenge: string;
  approach: string;
  architectureDescription: string;
  architectureDiagram: string[];
  deepDiveTitle: string;
  deepDivePipeline: {
    step: string;
    description: string;
  }[];
  tradeoffs: Tradeoff[];
  results: string[]; // Keep empty or allow placeholders until actual measurements provided
  lessonsLearned: string[];
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  technologies: string[];
  technicalHighlights: string[];
  scenarios?: string[];
  formula?: {
    latex: string;
    description: string;
  };
  metrics?: { label: string; value: string }[];
  github: string;
  demo: string;
  featured: boolean;
  caseStudy: boolean;
  caseStudyData?: CaseStudyData;
}

export const projects: Project[] = [
  {
    slug: "physics-simulator",
    title: "Advanced Ball Collision Physics Simulator",
    subtitle: "Real-time 2D physics engine with interactive visualization",
    date: "September 12, 2025",
    description:
      "A real-time 2D physics simulation engine implementing impulse-based elastic collision resolution, configurable physical parameters, multiple rendering modes, and interactive simulation controls.",
    technologies: ["C++17", "STL", "JavaScript", "HTML5 Canvas"],
    github: "https://github.com/NikhilXplore/ball-collision-simulator", 
    demo: "#", // Replace with LIVE_DEMO_URL_HERE
    featured: true,
    caseStudy: true,
    formula: {
      latex: "j = \\frac{-(1 + e) \\cdot (\\vec{v}_{rel} \\cdot \\vec{n})}{\\frac{1}{m_1} + \\frac{1}{m_2}}",
      description: "Impulse magnitude calculation for 2D rigid elastic collision",
    },
    scenarios: [
      "Solar System",
      "Newton's Cradle",
      "Pool Break",
      "Chaos",
      "Ball Rain",
      "Binary Orbit",
    ],
    technicalHighlights: [
      "Impulse-based collision resolution",
      "Momentum conservation",
      "Mass-weighted position correction",
      "Gravity and air resistance",
      "Configurable restitution",
      "Wall collision handling",
      "Real-time kinetic energy statistics",
      "System momentum calculations",
      "Interactive ball launching",
      "Multiple simulation scenarios",
    ],
    caseStudyData: {
      problem:
        "Standard high-level physics libraries often conceal the core mathematical formulations behind physics simulations. The goal of this project was to construct a 2D physics engine from first principles to understand collision dynamics, numerical stability, and energy conservation under continuous updates.",
      technicalChallenge:
        "Handling edge cases in discrete simulation steps: preventing sinking/overlap when bodies experience high velocities ('tunneling'), maintaining momentum conservation across varying restitution coefficients, and avoiding jitter when resting contacts occur.",
      approach:
        "Designed an impulse-based model where velocities are modified instantaneously upon contact normal detection. Implemented mass-weighted positional displacement to cleanly resolve geometric overlaps before resolving velocity impulses.",
      architectureDescription:
        "The engine operates on a fixed-timestep update loop. Broad-phase checking feeds into narrow-phase circle-to-circle and circle-to-boundary intersection tests, followed by the impulse resolver and renderer.",
      architectureDiagram: [
        "Simulation Loop",
        "  ├── Integrator (Symplectic Euler)",
        "  ├── Spatial Boundary Check",
        "  ├── Narrowphase Detection (Circle vs Circle / Wall)",
        "  ├── Impulse Collision Solver",
        "  └── Renderer / Telemetry Exporter",
      ],
      deepDiveTitle: "Collision Resolution Pipeline",
      deepDivePipeline: [
        {
          step: "Collision Detection",
          description: "Detect circle distance d < (r1 + r2) between entities.",
        },
        {
          step: "Collision Normal",
          description: "Compute unit normal vector n = (p2 - p1) / |p2 - p1|.",
        },
        {
          step: "Relative Velocity",
          description: "Calculate v_rel = v2 - v1 along the normal vector n.",
        },
        {
          step: "Impulse Calculation",
          description: "Evaluate scalar impulse j using restitution e and inverse masses.",
        },
        {
          step: "Velocity Update",
          description: "Apply delta impulses: v1' = v1 - (j/m1)*n and v2' = v2 + (j/m2)*n.",
        },
        {
          step: "Position Correction",
          description: "Displace overlapping bodies inversely proportional to their mass to prevent sticking.",
        },
      ],
      tradeoffs: [
        {
          decision: "Impulse-based resolution over continuous constraint equations",
          why: "Permits straightforward per-pair computation suitable for 2D particle and sphere simulation without heavy matrix solvers.",
          tradeoff: "May exhibit minor jitter in dense multi-body resting stacks.",
        },
        {
          decision: "Symplectic Euler integration instead of explicit Euler",
          why: "Significantly better energy preservation in orbital and oscillating scenarios.",
          tradeoff: "Slightly more sensitive to abrupt parameter changes than Runge-Kutta 4th order.",
        },
      ],
      results: [
        // Placeholder for future metrics
        "[Add metric: frame time benchmarks]",
        "[Add metric: max concurrent bodies at 60 FPS]",
      ],
      lessonsLearned: [
        "Pure mathematical collision laws require careful floating-point epsilon handling to avoid zero-division when bodies spawn at identical coordinates.",
        "Separating the geometric overlap resolution from the velocity response is critical to avoid artificial kinetic energy injection.",
      ],
    },
  },
  {
    slug: "editor-video-player",
    title: "Editor Video Player",
    subtitle: "Real-time ASCII video playback inside Visual Studio Code",
    date: "August 2026",
    description:
      "A Visual Studio Code extension that converts video frames into ASCII art and renders them directly inside the editor, creating a text-based video playback experience without using the terminal.",
    technologies: ["JavaScript", "VS Code Extension API"],
    github: "https://github.com/NikhilXplore/CodePlayer", 
    demo: "#", // Replace with LIVE_DEMO_URL_HERE
    featured: true,
    caseStudy: true,
    technicalHighlights: [
      "Video frame processing",
      "ASCII character mapping",
      "Real-time frame updates",
      "VS Code editor integration",
      "Text-based rendering",
      "Frame-by-frame playback",
    ],
    caseStudyData: {
      problem:
        "Visual Studio Code is designed for code editing, not streaming multimedia. The project explores the boundaries of the VS Code TextEditor API and document lifecycle by transforming raw video frames into character density representations rendered in real-time.",
      technicalChallenge:
        "VS Code's text buffer edits are asynchronous and trigger document history, validation, and language server passes. Pushing 24–30 full-screen text updates per second without causing the editor to freeze required fine-grained buffer management.",
      approach:
        "Frames are extracted and downscaled to target editor column/row dimensions. Pixels are converted to luminance values and mapped to an 8-level ASCII density ramp (' .,:;i1tfLCG08@'). Output buffers are written using WorkspaceEdit transactions.",
      architectureDescription:
        "The extension coordinates frame sampling, luminance reduction, ASCII mapping, and non-undoable editor buffer replacement synchronized to a playback timer.",
      architectureDiagram: [
        "Video Input Source",
        "  ├── Frame Extractor (Canvas / Offscreen buffer)",
        "  ├── Downsampler (Aspect-ratio adjusted matrix)",
        "  ├── Luminance to ASCII Density Mapper",
        "  └── VS Code TextEditor Apply Edit Pipeline",
      ],
      deepDiveTitle: "Frame Processing & Playback Pipeline",
      deepDivePipeline: [
        {
          step: "Video",
          description: "Load video file and initialize media frame reader.",
        },
        {
          step: "Frame Extraction",
          description: "Extract raw RGBA pixel arrays for the current timestamp.",
        },
        {
          step: "Frame Processing",
          description: "Resize frame matrix to match editor character aspect ratio (typically 1:2 height/width).",
        },
        {
          step: "Brightness Mapping",
          description: "Compute perceived luminance using standard ITU-R BT.601 weights (0.299R + 0.587G + 0.114B).",
        },
        {
          step: "ASCII Character Mapping",
          description: "Quantize brightness levels to corresponding ASCII characters from light to dark density.",
        },
        {
          step: "Editor Content Update",
          description: "Directly swap the virtual text document lines in the active editor view.",
        },
      ],
      tradeoffs: [
        {
          decision: "In-editor text document rendering over VS Code Webview panel",
          why: "The goal was genuine editor rendering within an actual code tab rather than embedding an HTML5 video inside an iframe.",
          tradeoff: "Framerate is bounded by editor text-decoration and syntax highlight throughput.",
        },
        {
          decision: "Pre-quantized grayscale ramp over full 256-color ANSI escapes",
          why: "Standard editor documents render raw text characters cleanly without terminal color escape sequence parsing overhead.",
          tradeoff: "Monochromatic rendering output.",
        },
      ],
      results: [
        // Placeholder for future metrics
        "[Add metric: playback FPS inside editor]",
        "[Add metric: character grid resolution]",
      ],
      lessonsLearned: [
        "Editor character cells are non-square; failing to apply font-aspect aspect compensation (around 0.55 aspect factor) produces vertically stretched video.",
        "Bypassing undo history stack is essential to prevent memory leakage during high-frequency text replacement.",
      ],
    },
  },
  {
    slug: "bank-management-system",
    title: "Bank Management System",
    subtitle: "Java + MySQL banking application",
    date: "September 10, 2025",
    description:
      "A console-based banking application for managing accounts, balances, deposits, withdrawals, and transaction data using Java and a MySQL database.",
    technologies: ["Java", "MySQL", "JDBC"],
    github: "https://github.com/NikhilXplore/Bank_Management_System", 
    demo: "#", // Replace with LIVE_DEMO_URL_HERE
    featured: true,
    caseStudy: true,
    technicalHighlights: [
      "Account management",
      "Balance management",
      "Deposits",
      "Withdrawals",
      "Transaction records",
      "MySQL persistence",
      "JDBC database connectivity",
    ],
    caseStudyData: {
      problem:
        "Building foundational knowledge in relational database design, transactional consistency, and programmatic database access in Java using standard JDBC interfaces.",
      technicalChallenge:
        "Ensuring data integrity during multi-step operations like withdrawals and transfers, preventing dirty reads or inconsistent states if an application interruption occurs mid-transaction.",
      approach:
        "Implemented parameterized PreparedStatements to guard against SQL injection, alongside explicit transaction management (disabling auto-commit, executing updates, and rolling back upon SQLExceptions).",
      architectureDescription:
        "Layered console architecture separating user prompt handling, business logic validation, and database access object (DAO) queries connecting to MySQL via JDBC.",
      architectureDiagram: [
        "Java Application (Console Interface)",
        "  │",
        "  │ JDBC Connection & PreparedStatements",
        "  ▼",
        "MySQL Relational Database",
        "  ├── Users Table",
        "  ├── Accounts Table",
        "  └── Transactions Ledger Table",
      ],
      deepDiveTitle: "Data Flow Architecture",
      deepDivePipeline: [
        {
          step: "User",
          description: "Initiates console command (e.g. Deposit, Withdraw, Query Balance).",
        },
        {
          step: "Java Application",
          description: "Validates inputs, account status, and transaction amounts.",
        },
        {
          step: "JDBC",
          description: "Prepares parameterized queries and manages connection state.",
        },
        {
          step: "MySQL",
          description: "Executes atomic query within transaction context.",
        },
        {
          step: "Accounts / Transactions",
          description: "Persists balance change and appends record to transactions ledger.",
        },
      ],
      tradeoffs: [
        {
          decision: "Pure JDBC without heavy ORM framework (e.g. Hibernate)",
          why: "Prioritized direct understanding of raw SQL execution, connection pools, and relational fundamentals.",
          tradeoff: "More manual boilerplate code for mapping ResultSets to Java objects.",
        },
      ],
      results: [
        // Placeholder for future metrics
        "[Add metric: transaction query latency]",
        "[Add metric: test suite coverage]",
      ],
      lessonsLearned: [
        "Always enforce ACID guarantees using explicit transaction commit and rollback handlers during financial updates.",
        "Using PreparedStatement is mandatory not only for security against SQL injection but also for query compilation caching.",
      ],
    },
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    subtitle: "Responsive personal portfolio website",
    date: "April 5, 2025",
    description:
      "A responsive personal portfolio website created to showcase projects, technical skills, and contact information.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/NikhilXplore/Portfolio", 
    demo: "#", // Replace with LIVE_DEMO_URL_HERE
    featured: false,
    caseStudy: false,
    technicalHighlights: [
      "Responsive design",
      "Project showcase",
      "Technical skills",
      "Contact form",
      "Personal branding",
    ],
  },
];
