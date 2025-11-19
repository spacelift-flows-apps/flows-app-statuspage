import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const replaceMetricsForPageAccessUser: AppBlock = {
  name: "Replace metrics for page access user",
  description: "Replace metrics for page access user",
  category: "Page Access User Metrics",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        page_access_user_id: {
          name: "Page Access User ID",
          description: "Page Access User Identifier",
          type: "string",
          required: true,
        },
        metric_ids: {
          name: "Metric IDs",
          description: "List of metrics to add",
          type: ["string"],
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/page_access_users/${config.page_access_user_id}/metrics`;

        // Build request body
        const body: any = {};
        if (config.metric_ids !== undefined)
          body.metric_ids = config.metric_ids;

        try {
          const result = await client.post(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to replace metrics for page access user: ${errorMessage}`,
          );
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
        description: "Delete metric for page access user",
        properties: {
          id: {
            type: "string",
            description: "Page Access User Identifier",
          },
          page_id: {
            type: "string",
          },
          email: {
            type: "string",
          },
          external_login: {
            type: "string",
            description: 'IDP login user id. Key is typically "uid".',
          },
          page_access_group_id: {
            type: "string",
          },
          page_access_group_ids: {
            type: "string",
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
