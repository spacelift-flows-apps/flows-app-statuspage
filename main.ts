import { defineApp } from "@slflows/sdk/v1";
import { blocks } from "./blocks/index";
import { createStatuspageClient } from "./utils/statuspageClient";

export const app = defineApp({
  name: "Atlassian Statuspage",
  installationInstructions:
    "Statuspage integration app for managing status pages, incidents, components, and subscribers.\n\nTo install:\n1. Generate an API key from your Statuspage account:\n   - Go to https://manage.statuspage.io/\n   - Navigate to the 'API Info' section\n   - Generate or copy your API key\n2. Add your API key below\n3. Start using the blocks in your flows to manage your status pages",

  blocks,

  config: {
    apiKey: {
      name: "API Key",
      description:
        "Your Statuspage API key (find in manage.statuspage.io > API Info)",
      type: "string",
      required: true,
      sensitive: true,
    },
  },

  signals: {
    organizationId: {
      name: "Organization ID",
      description: "The ID of your Statuspage organization",
    },
  },

  async onSync(input) {
    const { apiKey } = input.app.config;

    try {
      const client = createStatuspageClient({ apiKey });

      // Validate credentials by fetching user pages
      const pages = await client.get<any>("/pages");

      return {
        newStatus: "ready",
        signalUpdates: {
          organizationId: pages[0]?.id || "unknown",
        },
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      console.error(
        "Error during Statuspage API authentication:",
        errorMessage,
      );

      return {
        newStatus: "failed",
        customStatusDescription: "Authentication error, see logs",
      };
    }
  },
});
