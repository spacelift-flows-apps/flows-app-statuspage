import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const updateAMetricProviderPut: AppBlock = {
  name: "Update a metric provider",
  description: "Update a metric provider",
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
        metrics_provider_id: {
          name: "Metrics Provider ID",
          description: "Metric Provider Identifier",
          type: "string",
          required: true,
        },
        type: {
          name: "Type",
          description: "The type",
          type: "string",
          required: false,
        },
        metric_base_uri: {
          name: "Metric Base URI",
          description: "The metric_base_uri",
          type: "string",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/metrics_providers/${config.metrics_provider_id}`;

        // Build request body
        const metrics_provider: any = {};
        if (config.type !== undefined) metrics_provider.type = config.type;
        if (config.metric_base_uri !== undefined)
          metrics_provider.metric_base_uri = config.metric_base_uri;
        const body = { metrics_provider };

        try {
          const result = await client.put(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to update a metric provider: ${errorMessage}`,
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
};
