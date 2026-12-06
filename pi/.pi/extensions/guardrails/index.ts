import {
  type ExtensionAPI,
  type ToolCallEvent,
  isToolCallEventType,
} from "@earendil-works/pi-coding-agent";

import { readFileSync } from "node:fs";

type Decision = "allow" | "deny" | "confirm";

type PathTool = "read" | "write" | "edit";

interface Config {
  protectedPaths: Record<PathTool, string[]>;
  requireConfirmation: {
    bash: string[];
  };
}

interface RawConfig {
  protectedPaths?: Partial<Record<PathTool, string[]>>;
  requireConfirmation?: {
    bash?: string[];
  };
}

// Configuration loading and normalization
export function loadConfig(): Config {
  let raw: RawConfig = {};

  try {
    const configPath = new URL("./config.json", import.meta.url);
    const content = readFileSync(configPath, "utf-8");

    raw = JSON.parse(content) ?? {};
  } catch (error) {
    console.error("Failed to load guardrails config:", error);
  }

  return {
    protectedPaths: {
      read: raw.protectedPaths?.read ?? [],
      write: raw.protectedPaths?.write ?? [],
      edit: raw.protectedPaths?.edit ?? [],
    },
    requireConfirmation: {
      bash: raw.requireConfirmation?.bash ?? [],
    },
  };
}

// Policy evaluation
export function evaluatePolicy(
  event: ToolCallEvent,
  config: Config,
): Decision {
  if (
    isToolCallEventType("read", event) ||
    isToolCallEventType("write", event) ||
    isToolCallEventType("edit", event)
  ) {
    const path = event.input.path;
    const rules = config.protectedPaths[event.toolName];

    const isProtected = rules.some((rule) =>
      path.includes(rule),
    );

    if (isProtected) {
      return "deny";
    }
  }

  if (isToolCallEventType("bash", event)) {
    const command = event.input.command;
    const rules = config.requireConfirmation.bash;

    const requiresConfirmation = rules.some((rule) =>
      command.includes(rule),
    );

    if (requiresConfirmation) {
      return "confirm";
    }
  }

  return "allow";
}

// Extension entry point and policy enforcement
export default function guardrails(pi: ExtensionAPI) {
  const config = loadConfig();

  pi.on("tool_call", async (event, ctx) => {
    const decision = evaluatePolicy(event, config);

    switch (decision) {
      case "deny": {
        const reason = "Operation prohibited by guardrails";

        if (ctx.hasUI) {
          ctx.ui.notify(reason, "warning");
        }

        return {
          block: true,
          reason,
        };
      }

      case "confirm": {
        if (!ctx.hasUI) {
          return {
            block: true,
            reason: "Human approval required",
          };
        }

        const approved = await ctx.ui.confirm(
          "Permission required",
          `Allow ${event.toolName}: ${JSON.stringify(event.input)}?`,
        );

        if (!approved) {
          return {
            block: true,
            reason: "Operation denied by user",
          };
        }

        return undefined;
      }

      case "allow":
        return undefined;
    }
  });
}
