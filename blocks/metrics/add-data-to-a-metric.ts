import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const addDataToAMetric: AppBlock = {
  name: "Add data to a metric",
  description: "Add data to a metric",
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
        metric_id: {
          name: "Metric ID",
          description: "Metric Identifier",
          type: "string",
          required: true,
        },
        timestamp: {
          name: "Timestamp",
          description: "Time to store the metric against",
          type: "number",
          required: false,
        },
        value: {
          name: "Value",
          description: "The value",
          type: "number",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/metrics/${config.metric_id}/data`;

        // Build request body
        const data: any = {};
        if (config.timestamp !== undefined) data.timestamp = config.timestamp;
        if (config.value !== undefined) data.value = config.value;
        const body = { data };

        try {
          const result = await client.post(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to add data to a metric: ${errorMessage}`);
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
        description: "Add data to a metric",
        properties: {
          data: {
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
  },
};
