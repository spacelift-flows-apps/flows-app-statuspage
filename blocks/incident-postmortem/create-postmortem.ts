import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const createPostmortem: AppBlock = {
  name: "Create Postmortem",
  description: "Create Postmortem",
  category: "Incident Postmortem",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        incident_id: {
          name: "Incident ID",
          description: "Incident Identifier",
          type: "string",
          required: true,
        },
        body_draft: {
          name: "Body Draft",
          description: "Body of Postmortem to create.",
          type: "string",
          required: true,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/incidents/${config.incident_id}/postmortem`;

        // Build request body
        const postmortem: any = {};
        if (config.body_draft !== undefined)
          postmortem.body_draft = config.body_draft;
        const body = { postmortem };

        try {
          const result = await client.put(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to create postmortem: ${errorMessage}`);
        }
      },
    },
  },

  outputs: {
    default: {
      name: "Result",
      description: "The response from the Statuspage API",
      default: true,
      possiblePrimaryParents: ["default"],
      type: {
        type: "object",
        description: "Revert Postmortem",
        properties: {
          preview_key: {
            type: "string",
            description: "Preview Key",
          },
          body: {
            type: "string",
            description: "Postmortem body",
          },
          body_updated_at: {
            type: "string",
          },
          body_draft: {
            type: "string",
            description: "Body draft",
          },
          body_draft_updated_at: {
            type: "string",
          },
          published_at: {
            type: "string",
          },
          notify_subscribers: {
            type: "boolean",
            description: "Should email subscribers be notified.",
          },
          notify_twitter: {
            type: "boolean",
            description: "Should Twitter followers be notified.",
          },
          custom_tweet: {
            type: "string",
            description: "Custom tweet for Incident Postmortem",
          },
          created_at: {
            type: "string",
          },
          updated_at: {
            type: "string",
          },
        },
      },
    },
  },
};
