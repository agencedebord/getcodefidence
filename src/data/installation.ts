export interface InstallMethod {
  id: string;
  label: string;
  command: string;
}

export interface SetupStep {
  number: number;
  title: string;
  command?: string;
  description: string;
}

export const installMethods: InstallMethod[] = [
  {
    id: "npm",
    label: "npm",
    command: "npm install -g @agence-debord/codefidence",
  },
  {
    id: "homebrew",
    label: "Homebrew",
    command: "brew install agencedebord/tap/codefidence",
  },
  {
    id: "cargo",
    label: "Cargo",
    command: "cargo install codefidence",
  },
  {
    id: "source",
    label: "Source",
    command:
      "git clone https://github.com/agencedebord/codefidence.git\ncd codefidence && cargo install --path .",
  },
];

export const setupSteps: SetupStep[] = [
  {
    number: 1,
    title: "Install",
    description: "Install codefidence using your preferred method.",
  },
  {
    number: 2,
    title: "Initialize",
    command: "codefidence init --full",
    description:
      "Scans your codebase, installs Claude Code hooks, patches CLAUDE.md.",
  },
  {
    number: 3,
    title: "Review",
    command: "codefidence status",
    description:
      "See what was found: domains, memory items, coverage.",
  },
];
