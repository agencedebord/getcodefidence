export interface Command {
  name: string;
  args?: string;
  description: string;
}

export interface CommandGroup {
  name: string;
  commands: Command[];
}

export const commandGroups: CommandGroup[] = [
  {
    name: "Read",
    commands: [
      {
        name: "consult",
        args: "[domain]",
        description: "Display memory items for a domain or all domains.",
      },
      {
        name: "search",
        args: "<term>",
        description: "Full-text search across all memory items.",
      },
      {
        name: "status",
        description: "Overview of domains, items, coverage, and health.",
      },
      {
        name: "review",
        args: "[domain]",
        description:
          "Interactive review of items that need attention or validation.",
      },
    ],
  },
  {
    name: "Write",
    commands: [
      {
        name: "add domain",
        args: "<name>",
        description: "Create a new knowledge domain.",
      },
      {
        name: "add context",
        args: '"<text>"',
        description: "Add a context item to the wiki.",
      },
      {
        name: "add decision",
        args: '"<text>"',
        description: "Record an architectural or business decision.",
      },
      {
        name: "confirm",
        args: "<target>",
        description: "Mark an item as confirmed and trusted.",
      },
      {
        name: "deprecate",
        args: "<target>",
        description: "Mark an item as deprecated.",
      },
      {
        name: "rename-domain",
        args: "<old> <new>",
        description: "Rename an existing domain.",
      },
      {
        name: "import",
        args: "<folder>",
        description: "Import memory items from an external folder.",
      },
    ],
  },
  {
    name: "Analyze",
    commands: [
      {
        name: "context",
        args: "--file <path>",
        description: "Surface relevant memory items for a specific file.",
      },
      {
        name: "check-diff",
        args: "[files]",
        description:
          "Check changed files against memory items for violations.",
      },
      {
        name: "detect-drift",
        args: "--file <path>",
        description:
          "Identify stale or mismatched items for a given file.",
      },
      {
        name: "validate",
        description:
          "Validate the integrity and consistency of all memory items.",
      },
    ],
  },
  {
    name: "Maintain",
    commands: [
      {
        name: "rebuild",
        description: "Rebuild the wiki index from source files.",
      },
      {
        name: "index",
        description: "Update the search index for all memory items.",
      },
      {
        name: "graph",
        description:
          "Generate a dependency graph of domains and items.",
      },
    ],
  },
  {
    name: "Candidates",
    commands: [
      {
        name: "generate-candidates",
        description:
          "Auto-generate potential memory items from codebase heuristics.",
      },
      {
        name: "promote",
        args: "<id>",
        description: "Promote a candidate to a full memory item.",
      },
      {
        name: "promote",
        args: "--next",
        description: "Promote the next candidate in the queue.",
      },
      {
        name: "reject",
        args: "<id>",
        description: "Reject a candidate item.",
      },
    ],
  },
  {
    name: "Hooks",
    commands: [
      {
        name: "install-hooks",
        description:
          "Install Claude Code PreToolUse and PostToolUse hooks.",
      },
      {
        name: "uninstall-hooks",
        description: "Remove installed Claude Code hooks.",
      },
    ],
  },
];
