import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const addDataPointsToMetrics: AppBlock = {
  name: "Add data points to metrics",
  description: "Add data points to metrics",
  category: "Metrics",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        data: {
          name: "Data",
          description: "The data",
          type: {
            type: "object",
            description: "Add data points to metrics",
            properties: {
              metric_id: {
                type: "array",
                description: "Metric identifier to add data to",
                items: {
                  type: "object",
                  properties: {
                    timestamp: {
                      type: "integer",
                    },
                    value: {
                      type: "number",
                    },
                  },
                },
              },
            },
          },
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/metrics/data`;

        // Build request body
        const body: any = {};
        if (config.data !== undefined) body.data = config.data;

        try {
          const result = await client.post(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to add data points to metrics: ${errorMessage}`,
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
        properties: {
          success: {
            type: "boolean",
            description: "Whether the operation was successful",
          },
        },
      },
    },
  },
};
