export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: "M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7C5 4 4 5 4 7zm3-1h10m-10 4h10m-10 4h6",
    title: "Memory Items",
    description:
      "Capture exceptions, decisions, and business rules as structured YAML items linked to the files they affect.",
  },
  {
    icon: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8zm11 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    title: "Context Surfacing",
    description:
      "Automatically surfaces relevant memory items before file edits via Claude Code PreToolUse hooks.",
  },
  {
    icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zm-2-8l2 2 4-4",
    title: "Diff Checking",
    description:
      "Flags affected exceptions and decisions after code changes, preventing unintended reversions.",
  },
  {
    icon: "M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z",
    title: "Confidence Levels",
    description:
      "Five trust levels from confirmed to needs-validation help you know which knowledge to rely on.",
  },
  {
    icon: "M16 18l6-6-6-6M8 6l-6 6 6 6",
    title: "Multi-Language Support",
    description:
      "Scans TypeScript, JavaScript, Python, Rust, Go, Ruby, Java, and PHP codebases.",
  },
  {
    icon: "M22 3H2l4 6h3l-4-6m7 0l4 6h3l-4-6M2 9v12h20V9m-7 3H9",
    title: "Candidate Workflow",
    description:
      "Auto-generates potential memory items from heuristics. Review, promote, or reject candidates.",
  },
  {
    icon: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4m0 4h.01",
    title: "Drift Detection",
    description:
      "Identifies when wiki notes become stale or when code changes violate documented decisions.",
  },
  {
    icon: "M6 3v12m0 0l-3-3m3 3l3-3M18 9v12m0-12l3 3m-3-3l-3 3M12 3v18",
    title: "CI Integration",
    description:
      "Run check-diff with --pr-comment in CI to flag knowledge violations on pull requests.",
  },
];
