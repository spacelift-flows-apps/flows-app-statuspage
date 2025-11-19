import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getAListOfMetricProviders: AppBlock = {
  name: "Get a list of metric providers",
  description: "Get a list of metric providers",
  category: "Metric Providers",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/metrics_providers`;

        try {
          const result = await client.get(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to get a list of metric providers: ${errorMessage}`,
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
        type: "array",
        items: {
          type: "object",
          description: "Delete a metric provider",
          properties: {
            id: {
              type: "string",
              description: "Identifier for Metrics Provider",
            },
            type: {
              type: "string",
            },
            disabled: {
              type: "boolean",
            },
            metric_base_uri: {
              type: "string",
            },
            last_revalidated_at: {
              type: "string",
            },
            created_at: {
              type: "string",
            },
            updated_at: {
              type: "string",
            },
            page_id: {
              type: "integer",
            },
          },
        },
      },
    },
  },
};
