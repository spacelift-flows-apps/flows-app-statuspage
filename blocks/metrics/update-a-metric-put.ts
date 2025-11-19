import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const updateAMetricPut: AppBlock = {
  name: "Update a metric",
  description: "Update a metric",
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
        name: {
          name: "Name",
          description: "Name of metric",
          type: "string",
          required: false,
        },
        metric_identifier: {
          name: "Metric Identifier",
          description:
            "Metric Display identifier used to look up the metric data from the provider",
          type: "string",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/metrics/${config.metric_id}`;

        // Build request body
        const metric: any = {};
        if (config.name !== undefined) metric.name = config.name;
        if (config.metric_identifier !== undefined)
          metric.metric_identifier = config.metric_identifier;
        const body = { metric };

        try {
          const result = await client.put(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to update a metric: ${errorMessage}`);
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
        description: "Create a metric for a metric provider",
        properties: {
          id: {
            type: "string",
            description: "Metric identifier",
          },
          metrics_provider_id: {
            type: "string",
            description: "Metric Provider identifier",
          },
          metric_identifier: {
            type: "string",
            description:
              "Metric Display identifier used to look up the metric data from the provider",
          },
          name: {
            type: "string",
            description: "Name of metric",
          },
          display: {
            type: "boolean",
            description: "Should the metric be displayed",
          },
          tooltip_description: {
            type: "string",
          },
          backfilled: {
            type: "boolean",
          },
          y_axis_min: {
            type: "number",
          },
          y_axis_max: {
            type: "number",
          },
          y_axis_hidden: {
            type: "boolean",
            description: "Should the values on the y axis be hidden on render",
          },
          suffix: {
            type: "string",
            description: "Suffix to describe the units on the graph",
          },
          decimal_places: {
            type: "integer",
          },
          most_recent_data_at: {
            type: "string",
          },
          created_at: {
            type: "string",
          },
          updated_at: {
            type: "string",
          },
          last_fetched_at: {
            type: "string",
          },
          backfill_percentage: {
            type: "integer",
          },
          reference_name: {
            type: "string",
          },
        },
      },
    },
  },
};
